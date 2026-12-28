/* ============================================================================
   Themenseite: ein Abschnitt sichtbar, per #anker adressiert. Jeder Wechsel ist
   ein eigener Eintrag im Verlauf, Zurück führt an die alte Leseposition.
   Welcher Anker wohin gehört, weiß window.WEICHE (scripts/weiche.js).
   ========================================================================== */
import { Flip } from "gsap/Flip";
import { $, $$, an, esc, gleich, gsap, halte, ic, lies } from "./gemeinsam.js";
import { blatt, dBlatt, schliesse } from "./dialoge.js";
import { merkStand } from "./gemerkt.js";

gsap.registerPlugin(Flip);
const { S, finde, umgezogen } = window.WEICHE;
const blattEl = $("#blatt"), liste = $("#seitenliste"), secs = $$(".msec", blattEl);
let jetzt = null, still = false; /* still: Faltkapitel ohne Bewegung öffnen */

/* ---------- Tabellen fürs Handy: jede Zelle kennt ihre Spalte ---------- */
$$(".tbl-wrap table", blattEl).forEach((t) => {
  const h = $$("thead th", t).map((x) => x.textContent.trim());
  $$("tbody tr", t).forEach((r) => [...r.cells].forEach((c, i) => {
    if (c.colSpan > 1) return;
    if (h[i] && !c.dataset.l) c.dataset.l = h[i];
    if (i && c.textContent.trim().length < 19 && (c.dataset.l || "").length < 22) c.classList.add("kz");
  }));
});

/* ---------- Schieberegler: gefüllte Spur ---------- */
const spur = (i) => i.style.setProperty("--p", ((i.value - (i.min || 0)) / ((i.max || 100) - (i.min || 0))) * 100 + "%");
$$("input[type=range]", blattEl).forEach(spur);
blattEl.addEventListener("input", (e) => { if (e.target.type === "range") spur(e.target); });

/* ---------- Balken wachsen einmal, sobald sie ins Bild kommen ---------- */
const auge = new IntersectionObserver((l) => l.forEach((e) => {
  if (!e.isIntersecting) return;
  auge.unobserve(e.target);
  if (an()) gsap.fromTo($$(".bb i", e.target), { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power3.out", stagger: 0.04, clearProps: "transform" });
}), { threshold: 0.25 });

/* ---------- Abschnitt zeigen ---------- */
function zeige(s) {
  const i = S.abschnitte.findIndex((a) => a[0] === s), titel = S.abschnitte[i][1];
  const sec = secs.find((x) => x.dataset.sec === s);
  jetzt = s;
  $("#vorab")?.remove();
  secs.forEach((x) => x.classList.toggle("an", x === sec));
  $("#titel").textContent = titel;
  $("#wo").textContent = `${S.name}, ${i + 1} von ${S.abschnitte.length}`;
  document.title = `${titel}, ${S.name} | bib`;
  $$("a", liste).forEach((a) => (a.dataset.h === s ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  const a = $("[aria-current]", liste), rand = $(".rand");
  if (a && (a.offsetTop > rand.scrollTop + rand.clientHeight - 90 || a.offsetTop < rand.scrollTop)) rand.scrollTop = a.offsetTop - rand.clientHeight / 2;

  const hs = $$("h2[id]:not(.msec-t),h3.section-label[id]", sec).filter((h) => !h.closest(".calc,.card,figure"));
  $("#aufseite").innerHTML = hs.length > 4 && !$(".fold", sec)
    ? `<details class="aufseite"><summary>Auf dieser Seite${ic("ab")}</summary>${hs.map((h) => `<a href="#${esc(h.id)}">${esc(h.textContent.trim())}</a>`).join("")}</details>` : "";

  const n = [...S.abschnitte.slice(i + 1), ...S.abschnitte.slice(0, i)].slice(0, 4);
  $("#auch").innerHTML = n.length
    ? `<h2 class="titel2">Mehr zu ${esc(S.name)}</h2><ul class="zeilen">${n.map((x) => `<li><a class="zeile" href="#${esc(x[0])}"><span><b>${esc(x[1])}</b></span>${ic("vor")}</a></li>`).join("")}</ul>${S.abschnitte.length > 5 ? `<button class="kn rand" data-tu="abschnitte">Alle ${S.abschnitte.length} Seiten</button>` : ""}` : "";

  document.documentElement.classList.remove("streich");
  void sec.offsetWidth;
  document.documentElement.classList.add("streich");
  $$(".balken", sec).forEach((f) => auge.observe(f));

  const hier = { f: S.datei, h: s, t: titel, m: S.name, b: S.b };
  merkStand(hier);
  halte("zuletzt", [hier, ...lies("zuletzt", []).filter((x) => !gleich(x, hier))].slice(0, 8));
  /* Zeichenflächen in Modul-Skripten messen erst, wenn sie sichtbar sind. */
  dispatchEvent(new Event("resize"));
}

/* ---------- Stelle im Abschnitt anfahren ---------- */
function suchwort() {
  try { const w = sessionStorage.getItem("bib-ziel"); sessionStorage.removeItem("bib-ziel"); return w; } catch { return null; }
}
function hin(id, sofort) {
  const sec = secs.find((x) => x.dataset.sec === jetzt), wort = suchwort()?.replace(/\s/g, "");
  const reihe = wort && $$("tbody tr,.gitem,.frow,.wahl>div,.werte>div,.bz", sec).find((r) => {
    const c = r.cells ? r.cells[0] : r.firstElementChild;
    return c && c.textContent.replace(/\s/g, "") === wort;
  });
  const e = reihe || (id && document.getElementById(id));
  if (!e) return false;
  /* Eingeklappt? Erst öffnen. */
  const falt = e.closest(".sec-body");
  still = true;
  if (falt && !falt.classList.contains("open")) falt.previousElementSibling?.click();
  if (e.matches(".fold:not(.open)")) e.click();
  still = false;
  const d = e.closest("details");
  if (d) d.open = true;
  requestAnimationFrame(() => {
    e.scrollIntoView({ behavior: an() && !sofort ? "smooth" : "auto", block: reihe ? "center" : "start" });
    if (reihe) { e.classList.add("blinkt"); setTimeout(() => e.classList.remove("blinkt"), 2600); }
  });
  return true;
}

/* ---------- Verlauf ---------- */
function gehe(hash, y) {
  const weg = umgezogen(hash);
  if (weg) return location.replace(weg);
  const z = finde(hash);
  if (dBlatt.open) schliesse(dBlatt);
  if (z.s === jetzt) {
    if (y != null) scrollTo(0, y);
    else if (!hin(z.kopf)) scrollTo({ top: 0, behavior: an() ? "smooth" : "auto" });
    return;
  }
  const tun = () => { zeige(z.s); if (y != null) scrollTo(0, y); else { scrollTo(0, 0); hin(z.kopf, true); } };
  if (an() && document.startViewTransition) document.startViewTransition(tun).ready.catch(() => {});
  else tun();
  $("#ansicht").focus({ preventScroll: true });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest?.("a[href]");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
  if (a.origin !== location.origin || a.pathname !== location.pathname || a.hash.length < 2 || a.matches(".sprung")) return;
  e.preventDefault();
  if (a.hash !== location.hash) {
    history.replaceState({ y: scrollY }, "");
    history.pushState(null, "", a.hash);
  }
  gehe(a.hash.slice(1));
});
addEventListener("popstate", (e) => gehe(location.hash.slice(1), e.state?.y));

/* ---------- Bewegungen im Inhalt ---------- */
blattEl.addEventListener("click", (e) => {
  if (!an() || still) return;
  const sum = e.target.closest(".mehr > summary");
  if (sum) {
    const d = sum.parentNode, c = sum.nextElementSibling;
    if (d.open) {
      e.preventDefault();
      gsap.fromTo(c, { height: c.offsetHeight, overflow: "hidden" }, { height: 0, paddingBottom: 0, duration: 0.22, ease: "power2.inOut", onComplete: () => { d.open = false; gsap.set(c, { clearProps: "all" }); } });
    } else requestAnimationFrame(() => gsap.fromTo(c, { height: 0, overflow: "hidden" }, { height: "auto", duration: 0.32, ease: "power3.out", clearProps: "height,overflow" }));
  }
  const falt = e.target.closest(".fold"), b = falt?.nextElementSibling;
  if (b) requestAnimationFrame(() => { if (b.classList.contains("open")) gsap.fromTo(b, { height: 0, overflow: "hidden" }, { height: "auto", duration: 0.32, ease: "power3.out", clearProps: "height,overflow" }); });
});
/* Sortieren: Zeilen wandern sichtbar an ihren neuen Platz. */
blattEl.addEventListener("click", (e) => {
  const th = e.target.closest("th[data-s]"), r = th && an() ? $$("tbody tr", th.closest("table")) : [];
  if (!r.length || r.length > 60) return;
  const s = Flip.getState(r);
  setTimeout(() => Flip.from(s, { duration: 0.4, ease: "power2.inOut" }), 0);
}, true);

document.addEventListener("click", (e) => {
  if (!e.target.closest('[data-tu="abschnitte"]')) return;
  blatt(S.name, `<nav class="seitenliste" aria-label="Seiten in diesem Thema">${liste.innerHTML}</nav>`);
  $("#d-inhalt [aria-current]")?.scrollIntoView({ block: "center" });
});

/* ---------- Start: Weiche hat schon gewählt, hier kommt der Rest ---------- */
const start = finde(location.hash.slice(1));
zeige(start.s);
/* Erst wenn die Modul-Skripte Faltkapitel und Tabellen aufgebaut haben. Nach
   Zurück oder Neuladen gilt die alte Leseposition. */
const art = performance.getEntriesByType("navigation")[0]?.type;
addEventListener("DOMContentLoaded", () => {
  if (art === "reload" || art === "back_forward") { if (history.state?.y) scrollTo(0, history.state.y); return; }
  if (!hin(start.kopf, true)) scrollTo(0, 0);
});
