/* ============================================================================
   Läuft nach dem Build über die fertigen Themenseiten und baut daraus
     suche/seiten.json     Verzeichnis plus Überschriften und Rechner
     suche/antworten.json  jede Tabellenzeile, jeder Glossareintrag, jede Formel
     rechner.html          die Liste aller Rechner
   Neue Inhalte tauchen damit von selbst in Suche und Rechnerliste auf.
   Volltext macht zusätzlich Pagefind (npm run build).
   ========================================================================== */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { load } from "cheerio";

const esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const NAMEN = JSON.parse(await readFile(new URL("../data/rechner-namen.json", import.meta.url), "utf8"));

function leser($) {
  return (el) => {
    const k = $(el).clone();
    k.find(".dots,.ar,script,style").remove();
    k.find("br").replaceWith(" ");
    k.find(".ptag,.jp,.ge").before(" ");
    return k.text().replace(/\s+/g, " ").trim();
  };
}

export default function suche() {
  return {
    name: "bib-suche",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const pfad = (f) => fileURLToPath(new URL(f, dir));
        const seiten = JSON.parse(await readFile(pfad("suche/seiten.json"), "utf8"));
        const antworten = [], rechner = [], ohneNamen = [];

        /* Szenarien dürfen auf Überschriften zeigen. Gibt es eine nicht mehr, bricht der Build. */
        for (const f of (await readdir(pfad("."))).filter((x) => /^hub-.*\.html$/.test(x))) {
          const $ = load(await readFile(pfad(f), "utf8"));
          for (const a of $(".faelle .innen a").toArray()) {
            const [datei, anker] = $(a).attr("href").split("#");
            if (!(await readFile(pfad(datei), "utf8")).includes(` id="${anker}"`)) throw new Error(`faelle.json: ${datei}#${anker} gibt es nicht`);
          }
        }

        for (const [mi, m] of seiten.themen.entries()) {
          const $ = load(await readFile(pfad(m.f), "utf8"));
          const tx = leser($);
          for (const [si, s] of m.s.entries()) {
            const sec = $(`.msec[data-sec="${s[0]}"]`);
            const koepfe = [];
            let kopf = null;
            /* w: [Beschriftung, Wert]-Paare, das erste ist die Antwort */
            const dazu = (l, w, wo) => {
              w = w.filter((x) => x[1]).map((x) => [x[0], x[1].slice(0, 110)]).slice(0, 4);
              if (l && l.length <= 90 && w.length) antworten.push([l, w, mi, si, kopf?.id || "", wo ?? kopf?.t ?? ""]);
            };
            sec.find("h2,h3,h4,table,.calc,.gitem,.wahl>div,.werte>div,.balken .bz,.frow").each((_, e) => {
              const el = $(e);
              if (/^h[2-4]$/.test(e.name)) {
                if (el.is(".msec-t") || el.closest(".calc").length) return;
                kopf = { id: el.attr("id"), t: tx(e) };
                if (e.name !== "h4") koepfe.push(kopf.t);
              } else if (e.name === "table") {
                const th = el.find("thead th").toArray().map(tx);
                const haupt = el.find("tr.pmain");
                (haupt.length ? haupt : el.find("tbody tr")).each((_, r) => {
                  const c = $(r).children("td,th").toArray();
                  if (c.length < 2 || $(c[0]).attr("colspan")) return;
                  const v = c.map(tx);
                  dazu(v[0], v.slice(1).map((x, i) => [th[i + 1] || "", x === "—" ? "" : x]));
                });
              } else if (el.is(".calc")) {
                const h = el.find("h3,h4").first(), t = h.length ? tx(h) : kopf?.t || "";
                /* Ohne kurzen Namen in rechner-namen.json steht die Überschrift da. */
                const name = NAMEN[t] || t;
                if (!name) ohneNamen.push(`${m.id}#${s[0]}`);
                else if (!rechner.some((r) => r[0] === name)) rechner.push([name, mi, si, el.attr("id")]);
              } else if (el.is(".gitem")) dazu(tx(el.find(".gt")), [["", tx(el.find(".gd")).slice(0, 170)]], "Glossar");
              else if (el.is(".bz")) dazu(tx(el.find("dt")), [[tx(el.closest("figure").find(".bt")), tx(el.find(".bw"))]]);
              else if (el.is(".frow")) dazu(tx(el.find(".fn")), [["Formel", tx(el.find(".fe"))], ["", tx(el.find(".fx"))]], "Formel");
              else dazu(tx(el.children("dt")), [["", tx(el.find("dd b").first())], ["", tx(el.find("dd span").first())]]);
            });
            s[2] = koepfe.join(" ").slice(0, 600);
          }
        }
        rechner.sort((a, b) => a[0].localeCompare(b[0], "de"));
        seiten.rechner = rechner;
        await writeFile(pfad("suche/seiten.json"), JSON.stringify(seiten));
        await writeFile(pfad("suche/antworten.json"), JSON.stringify(antworten));

        const html = await readFile(pfad("rechner.html"), "utf8");
        const liste = rechner.map(([n, mi, , id]) => {
          const m = seiten.themen[mi];
          return `<li><a class="zeile" href="${m.f}#${esc(id)}"><i class="punkt" data-b="${m.b}"></i><span><b>${esc(n)}</b><small>${esc(m.n)}</small></span><svg class="ic" aria-hidden="true"><use href="#i-vor"></use></svg></a></li>`;
        }).join("");
        if (!html.includes("<li>rechnerliste</li>")) throw new Error("rechner.html: Marke für die Rechnerliste fehlt");
        await writeFile(pfad("rechner.html"), html.replace("<li>rechnerliste</li>", () => liste));

        logger.info(`${antworten.length} Antworten, ${rechner.length} Rechner`);
        if (ohneNamen.length) logger.warn(`Rechner ohne Überschrift, fehlen in der Liste:\n  ${ohneNamen.join("\n  ")}`);
      },
    },
  };
}
