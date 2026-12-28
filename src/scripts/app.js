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

/* ---------- Bereich: Themen und Szenarien klappen auf ---------- */
function klappe(l, auf, sofort) {
  const i = $(".innen", l), t = an() && !sofort ? 1 : 0;
  $(".tzeile", l).setAttribute("aria-expanded", auf);
  gsap.killTweensOf(i);
  if (auf) {
    gsap.set(i, { visibility: "visible" });
    /* Klappt es unten hinter der Leiste auf, rückt es gerade so weit hoch, dass alles zu sehen ist */
    gsap.to(i, { height: "auto", duration: 0.32 * t, ease: "power3.out",
      onComplete: () => sofort || l.scrollIntoView({ block: "nearest", behavior: t ? "smooth" : "auto" }) });
  } else gsap.to(i, { height: 0, duration: 0.24 * t, ease: "power2.inOut", onComplete: () => gsap.set(i, { visibility: "hidden" }) });
}
const listen = $$(".themen").map((u) => [...u.children]), alle = listen.flat();
const istAuf = (l) => $(".tzeile", l).getAttribute("aria-expanded") === "true";
/* Die Adresse merkt sich, was offen ist. So führt Zurück wieder genau dorthin. */
const adresse = (h) => history.replaceState(history.state, "", h ? "#" + h : location.pathname + location.search);

/* Auf dem Handy entweder Themen oder Szenarien, breit stehen beide nebeneinander */
const bereich = $(".bereich");
function ansicht(n) {
  if (!bereich) return;
  bereich.dataset.zeigt = n;
  for (const b of $$("[data-ansicht]", bereich)) b.setAttribute("aria-pressed", b.dataset.ansicht === n);
}
for (const b of $$("[data-ansicht]")) b.addEventListener("click", () => {
  ansicht(b.dataset.ansicht);
  adresse(b.dataset.ansicht === "szenarien" ? "szenarien" : "");
});
function offen() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h) ansicht(/^(fall-|szenarien$)/.test(h) ? "szenarien" : "themen");
  const l = alle.find((x) => x.dataset.m === h);
  for (const o of alle) if (o !== l && istAuf(o)) klappe(o, false, true);
  if (listen[0]?.length === 1 && listen[0][0] !== l) klappe(listen[0][0], true, true);
  if (l) { klappe(l, true, true); requestAnimationFrame(() => l.scrollIntoView({ block: "nearest" })); }
}
for (const liste of listen) for (const l of liste) $(".tzeile", l).addEventListener("click", () => {
  const auf = !istAuf(l);
  for (const o of liste) if (o !== l && istAuf(o)) klappe(o, false);
  klappe(l, auf);
  adresse(auf ? l.dataset.m : l.dataset.m.startsWith("fall-") ? "szenarien" : "");
});
if (alle.length) { offen(); addEventListener("hashchange", offen); }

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
