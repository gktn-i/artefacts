/* Einstieg der Oberfläche, läuft auf jeder Seite. */
import { $, $$, an, gsap, lies, zeile } from "./gemeinsam.js";
import { bildSpielen } from "./bilder.js";
import { merken, merkListe } from "./gemerkt.js";
import { sucheAuf } from "./suche.js";

/* ---------- Bilder laufen einmal: beim Öffnen, Darüberfahren, Antippen ---------- */
const laeuft = new WeakMap();
function spiele(id, e) {
  if (!e || !an() || laeuft.get(e)?.isActive()) return;
  laeuft.set(e, bildSpielen(id, e));
}
const band = $(".band .bild");
if (band) gsap.delayedCall(0.3, () => spiele(document.body.dataset.b, band));
const felder = $$(".bereiche a");
for (const f of felder) for (const n of ["pointerenter", "focus"]) f.addEventListener(n, () => spiele(f.dataset.b, $(".bild", f)));
try {
  if (felder.length && !sessionStorage.getItem("bib-da")) felder.forEach((f, i) => gsap.delayedCall(0.25 + i * 0.13, () => spiele(f.dataset.b, $(".bild", f))));
  sessionStorage.setItem("bib-da", "1");
} catch {}

/* ---------- Startseite: zuletzt gelesen ---------- */
function zuletzt() {
  const teil = $("#zuletzt"), l = lies("zuletzt", []).slice(0, 4);
  if (!teil || !l.length) return;
  teil.hidden = false;
  $("ul", teil).innerHTML = l.map((x) => `<li>${zeile(x)}</li>`).join("");
}
zuletzt();
addEventListener("pageshow", (e) => { if (e.persisted) zuletzt(); });

/* ---------- Bereich: Themen klappen auf ---------- */
function klappe(l, auf, sofort) {
  const i = $(".innen", l), t = an() && !sofort ? 1 : 0;
  $(".tzeile", l).setAttribute("aria-expanded", auf);
  gsap.killTweensOf(i);
  if (auf) {
    gsap.set(i, { visibility: "visible" });
    gsap.to(i, { height: "auto", duration: 0.32 * t, ease: "power3.out" });
  } else gsap.to(i, { height: 0, duration: 0.24 * t, ease: "power2.inOut", onComplete: () => gsap.set(i, { visibility: "hidden" }) });
}
const themen = $$(".themen > li");
function offen() {
  const l = themen.find((x) => x.dataset.m === location.hash.slice(1)) || (themen.length === 1 && themen[0]);
  if (l) { klappe(l, true, true); requestAnimationFrame(() => l.scrollIntoView({ block: "nearest" })); }
}
for (const l of themen) $(".tzeile", l).addEventListener("click", () => {
  const auf = $(".tzeile", l).getAttribute("aria-expanded") !== "true";
  for (const o of themen) if (o !== l && $(".tzeile", o).getAttribute("aria-expanded") === "true") klappe(o, false);
  klappe(l, auf);
});
offen();

/* ---------- Knöpfe und Tasten ---------- */
const TU = { suche: (b) => sucheAuf(b.dataset.q), gemerkt: merkListe, merken };
document.addEventListener("click", (e) => { const b = e.target.closest("[data-tu]"); TU[b?.dataset.tu]?.(b); });
document.addEventListener("keydown", (e) => {
  const tippt = e.target.closest?.("input,select,textarea,[contenteditable]");
  if ((e.key === "/" && !tippt && !e.metaKey && !e.ctrlKey && !e.altKey) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
    e.preventDefault();
    sucheAuf();
  }
});
const kopf = $("#kopf"), roll = () => kopf.classList.toggle("weg", scrollY > 8);
addEventListener("scroll", roll, { passive: true });
roll();
