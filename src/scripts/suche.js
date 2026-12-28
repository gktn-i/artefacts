/* ============================================================================
   Suche in drei Stufen: Antworten (Tabellenzeilen, Glossar, Formeln), Seiten
   und Rechner, zuletzt Volltext aus Pagefind. Die Daten entstehen beim Build
   (src/build/suche.mjs) und werden erst geladen, wenn jemand sucht.
   ========================================================================== */
import MiniSearch from "minisearch";
import { $, $$, esc } from "./gemeinsam.js";
import { dSuche, oeffne, schliesse } from "./dialoge.js";

const feld = $("#suchfeld"), treffer = $("#treffer"), stand = $("#suchstand");
const BEISPIELE = ["Rapsöl", "Steak medium rare", "PETG", "Eiche", "Kabelquerschnitt", "Wasser abkochen"];
const norm = (t) => t.toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const neu = (fields) => new MiniSearch({
  fields, processTerm: norm, storeFields: [],
  searchOptions: { boost: { l: 5, t: 2.5, p: 1.6, v: 1, w: 0.4 }, prefix: true, fuzzy: (t) => (t.length > 5 ? 0.18 : false) },
});

let themen = [], D = [], seiten = null, antworten = null, laedt = null, nr = 0, wahl = 0;
const json = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r.json(); };

/* Das kleine Verzeichnis zuerst, dann sind Seiten sofort findbar. */
function laden() {
  return (laedt ||= (async () => {
    const verz = await json("/suche/seiten.json");
    themen = verz.themen;
    const dok = [], dazu = (d) => { d.id = D.length; D.push(d); dok.push(d); };
    for (const m of themen) {
      dazu({ a: "s", l: m.n, t: m.k, v: "", p: m.bn, w: m.w, m, url: m.f, unter: "Ganzes Thema" });
      for (const s of m.s) dazu({ a: "s", l: s[1], t: m.n, v: s[2], p: m.bn, w: s[3], m, url: `${m.f}#${s[0]}`, unter: m.n });
    }
    for (const [n, mi, , id] of verz.rechner) dazu({ a: "r", l: n, t: "Rechner ausrechnen berechnen", v: "", p: themen[mi].n, w: "", m: themen[mi], url: `${themen[mi].f}#${id}`, unter: `Rechner in ${themen[mi].n}` });
    for (const [t, k, v, url, b, bn] of verz.faelle) dazu({ a: "f", l: t, t: k, v, p: bn, w: "Szenario", m: { b }, url, unter: `Szenario in ${bn}` });
    const s = neu(["l", "t", "v", "p", "w"]);
    s.addAll(dok);
    seiten = s;
    malen();
    const liste = (await json("/suche/antworten.json")).map(([l, w, mi, si, kopf, t]) => {
      const m = themen[mi], sec = m.s[si];
      const d = { id: D.length, a: "a", l, w2: w, t, v: w.map((x) => x.join(" ")).join(" "), p: `${m.n} ${sec[1]}`, m, url: `${m.f}#${kopf || sec[0]}`, unter: `${m.n}, ${sec[1]}` };
      D.push(d);
      return d;
    });
    const a = neu(["l", "t", "v", "p"]);
    await a.addAllAsync(liste, { chunkSize: 500 });
    antworten = a;
    malen();
  })().catch((e) => { laedt = null; throw e; }));
}

/* Erst alle Wörter zusammen, bei wenig Treffern auch einzelne. */
function hole(index, q, opt = {}) {
  let r = index.search(q, { combineWith: "AND", ...opt });
  if (r.length < 4) {
    const da = new Set(r.map((x) => x.id));
    r = r.concat(index.search(q, opt).filter((x) => !da.has(x.id)).slice(0, 6));
  }
  return r.map((x) => D[x.id]);
}

function antwortHtml(d) {
  const lang = d.w2.some((x) => x[1].length > 34), w = d.w2.slice(0, lang ? 1 : 3);
  return `<b>${esc(d.l)}</b><dl class="${lang ? "text" : ""}">${w.map((x) => `<div>${x[0] ? `<dt>${esc(x[0])}</dt>` : ""}<dd>${esc(x[1])}</dd></div>`).join("")}</dl><small>${esc(d.unter)}</small>`;
}
const eintrag = (d, innen) => `<a class="tr" role="option" tabindex="-1" data-b="${d.m.b}" href="${esc(d.url)}"${d.a === "a" ? ` data-wort="${esc(d.l)}"` : ""}>${innen}</a>`;

function malen() {
  const q = feld.value.trim(), meine = ++nr;
  if (!dSuche.open) return;
  feld.removeAttribute("aria-activedescendant");
  if (!q) {
    stand.textContent = "";
    treffer.innerHTML = "<h3>Zum Beispiel</h3>" + BEISPIELE.map((x) => `<button class="tr" data-q="${x}"><b>${x}</b></button>`).join("");
    return;
  }
  if (!seiten) { treffer.innerHTML = '<p class="leer">Suche wird vorbereitet</p>'; return; }
  const doppelt = new Set();
  const ant = antworten ? hole(antworten, q).filter((d) => { const k = d.l + d.w2[0][1]; return !doppelt.has(k) && doppelt.add(k); }).slice(0, 4) : [];
  const ab = hole(seiten, q, { boostDocument: (id) => (D[id].a === "r" ? 1.3 : 1) }).slice(0, 7);
  let h = "";
  if (ant.length) h += "<h3>Antworten</h3>" + ant.map((d) => eintrag(d, antwortHtml(d))).join("");
  if (ab.length) h += "<h3>Seiten</h3>" + ab.map((d) => eintrag(d, `<b>${esc(d.l)}</b><small>${esc(d.unter)}</small>`)).join("");
  treffer.innerHTML = h || (antworten ? '<p class="leer">Einen Moment</p>' : '<p class="leer">Suche wird vorbereitet</p>');
  treffer.scrollTop = 0;
  ordnen(0);
  volltext(q, meine, new Set([...ant, ...ab].map((d) => d.url)));
}

/* Pagefind kennt jedes Wort im Text. Fehlt der Index (Dev-Server), bleibt es still. */
let pf;
const pagefind = () => (pf ||= import(/* @vite-ignore */ new URL("/pagefind/pagefind.js", location.origin).href)
  .then(async (p) => { await p.options({ excerptLength: 16 }); return p; }).catch(() => null));
async function volltext(q, meine, da) {
  const p = await pagefind();
  const r = p && (await p.debouncedSearch(q, {}, 220));
  if (meine !== nr) return;
  const daten = r ? await Promise.all(r.results.slice(0, 5).map((x) => x.data())) : [];
  if (meine !== nr) return;
  const neue = [];
  for (const d of daten) {
    const s = (d.sub_results || []).filter((x) => x.url.includes("#")).sort((a, b) => gewicht(b) - gewicht(a))[0];
    const url = s && decodeURI(s.url).replace(/^\//, ""), m = url && themen.find((t) => t.f === url.split("#")[0]);
    if (m && !da.has(url)) neue.push({ a: "v", url, m, l: s.title, unter: m.n, auszug: s.excerpt });
  }
  const leer = $(".leer", treffer);
  if (neue.length) {
    leer?.remove();
    treffer.insertAdjacentHTML("beforeend", "<h3>Im Text</h3>" + neue.slice(0, 4).map((d) => eintrag(d, `<b>${esc(d.l)}</b><span class="auszug">${d.auszug}</span><small>${esc(d.unter)}</small>`)).join(""));
    ordnen(wahl);
  } else if (leer && antworten) {
    leer.textContent = "Dazu steht hier nichts. Versuch ein kürzeres Wort, zum Beispiel nur das Material oder das Bauteil.";
  }
  const n = $$("[role=option]", treffer).length;
  stand.textContent = n ? `${n} Treffer` : "Keine Treffer";
}
const gewicht = (s) => (s.weighted_locations || []).reduce((n, w) => n + (w.balanced_score || 0), 0);

function ordnen(n) {
  const l = $$("[role=option]", treffer);
  if (!l.length) return;
  wahl = (n + l.length) % l.length;
  l.forEach((e, i) => { e.id = "t" + i; e.setAttribute("aria-selected", i === wahl); });
  feld.setAttribute("aria-activedescendant", "t" + wahl);
  return l[wahl];
}

feld.addEventListener("input", malen);
feld.addEventListener("keydown", (e) => {
  const schritt = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (schritt) { e.preventDefault(); ordnen(wahl + schritt)?.scrollIntoView({ block: "nearest" }); }
  else if (e.key === "Escape") { e.preventDefault(); schliesse(dSuche); }
  else if (e.key === "Enter") { e.preventDefault(); $$("[role=option]", treffer)[wahl]?.click(); }
});
treffer.addEventListener("click", (e) => {
  const k = e.target.closest("[data-q]");
  if (k) { feld.value = k.dataset.q; feld.focus(); return malen(); }
  const a = e.target.closest("a");
  if (!a) return;
  /* Die gefundene Zeile wird auf der Zielseite kurz angestrichen (seite.js). */
  try { a.dataset.wort ? sessionStorage.setItem("bib-ziel", a.dataset.wort) : sessionStorage.removeItem("bib-ziel"); } catch {}
  if (!(e.metaKey || e.ctrlKey || e.shiftKey)) schliesse(dSuche);
});

export function sucheAuf(q) {
  oeffne(dSuche);
  if (typeof q === "string") feld.value = q;
  feld.focus();
  feld.select();
  malen();
  laden().catch(() => { treffer.innerHTML = '<p class="leer">Die Suche konnte nicht geladen werden. Schließen und noch einmal öffnen.</p>'; });
}
