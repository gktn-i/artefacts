/* Einstieg der Oberfläche, läuft auf jeder Seite. */
import { $, $$, lies, zeile } from "./gemeinsam.js";
import { merken, merkListe } from "./gemerkt.js";
import { menue } from "./menue.js";
import { sucheAuf } from "./suche.js";

/* ---------- Startseite: zuletzt gelesen ---------- */
function zuletzt() {
  const teil = $("#zuletzt"), l = lies("zuletzt", []).slice(0, 4);
  if (!teil || !l.length) return;
  teil.hidden = false;
  $("ul", teil).innerHTML = l.map((x) => `<li>${zeile(x)}</li>`).join("");
}
zuletzt();
addEventListener("pageshow", (e) => { if (e.persisted) zuletzt(); });

/* ---------- Bereich ----------
   Themen: breit stehen alle Seiten da und der Name ist ein Link, auf dem Handy
   klappt er auf. Szenarien: eins ist offen, breit steht die Antwort daneben. */
const bereich = $(".bereich"), breit = matchMedia("(min-width:960px)");
if (bereich) {
  const themen = $$(".themen>li", bereich), faelle = $$(".faelle>li", bereich);
  const knopf = (l) => l.querySelector(".tzeile,.frage");
  /* Die Adresse merkt sich, was offen ist. So führt Zurück wieder genau dorthin. */
  const adresse = (h) => history.replaceState(history.state, "", h ? "#" + h : location.pathname + location.search);
  const oeffne = (liste, l) => liste.forEach((o) => {
    o.classList.toggle("auf", o === l);
    if (liste === faelle || !breit.matches) knopf(o).setAttribute("aria-expanded", o === l);
  });
  const ansicht = (n) => {
    bereich.dataset.zeigt = n;
    for (const b of $$("[data-ansicht]", bereich)) b.setAttribute("aria-pressed", b.dataset.ansicht === n);
  };
  for (const b of $$("[data-ansicht]", bereich)) b.addEventListener("click", () => {
    ansicht(b.dataset.ansicht);
    adresse(b.dataset.ansicht === "szenarien" ? "szenarien" : "");
  });
  const rolle = () => themen.forEach((l) => {
    if (breit.matches) { knopf(l).removeAttribute("role"); knopf(l).removeAttribute("aria-expanded"); }
    else { knopf(l).setAttribute("role", "button"); knopf(l).setAttribute("aria-expanded", l.classList.contains("auf")); }
  });
  const nachAdresse = () => {
    const h = decodeURIComponent(location.hash.slice(1)), fall = /^(fall-|szenarien$)/.test(h);
    if (h) ansicht(fall ? "szenarien" : "themen");
    const l = [...themen, ...faelle].find((x) => x.dataset.m === h);
    oeffne(themen, themen.length === 1 ? themen[0] : themen.includes(l) ? l : null);
    oeffne(faelle, faelle.includes(l) ? l : breit.matches ? faelle[0] : null);
    if (l) requestAnimationFrame(() => l.querySelector(fall && breit.matches ? ".antwort" : ".tzeile,.frage").scrollIntoView({ block: "nearest" }));
  };
  for (const liste of [themen, faelle]) for (const l of liste) knopf(l).addEventListener("click", (e) => {
    if (liste === themen && breit.matches) return;
    e.preventDefault();
    const auf = breit.matches || !l.classList.contains("auf");
    oeffne(liste, auf ? l : null);
    adresse(auf ? l.dataset.m : liste === faelle ? "szenarien" : "");
    if (auf && !breit.matches) l.scrollIntoView({ block: "nearest" });
  });
  rolle();
  nachAdresse();
  breit.addEventListener("change", () => { rolle(); nachAdresse(); });
  addEventListener("hashchange", nachAdresse);
}

/* ---------- Thema: der offene Schalter steht im Bild ---------- */
const schalter = $(".schalter"), an = schalter && $("[aria-current]", schalter);
if (an) schalter.scrollLeft = an.offsetLeft - (schalter.clientWidth - an.offsetWidth) / 2;

/* ---------- Zurück: dahin, wo man herkam ----------
   Wer von außen kommt, hat hier noch keinen Verlauf. Dann gilt der Link, eine
   Ebene höher. */
const kannZurueck = () => (window.navigation ? navigation.canGoBack
  : history.length > 1 && document.referrer.startsWith(location.origin + "/"));
document.addEventListener("click", (e) => {
  const z = e.target.closest('[data-tu="zurueck"]');
  if (!z || e.metaKey || e.ctrlKey || e.shiftKey || !kannZurueck()) return;
  e.preventDefault();
  history.back();
});

/* ---------- Knöpfe und Tasten ---------- */
const TU = { suche: (b) => sucheAuf(b.dataset.q), gemerkt: merkListe, merken, menue, farbe: () => FARBE() };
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
