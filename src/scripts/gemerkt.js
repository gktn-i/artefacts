/* Merken: Lesezeichen auf diesem Gerät. */
import { $, $$, an, esc, gleich, gsap, halte, lies, zeile } from "./gemeinsam.js";
import { blatt, toast } from "./dialoge.js";

let merk = lies("merk", []);
let hier = null; /* Eintrag der offenen Seite */

export function merkStand(eintrag = hier) {
  hier = eintrag;
  const b = $("#merken");
  if (b && hier) {
    const ja = merk.some((x) => gleich(x, hier));
    b.setAttribute("aria-pressed", ja);
    $("span", b).textContent = ja ? "Gemerkt" : "Merken";
  }
  $$("[data-zahl]").forEach((z) => (z.textContent = merk.length || ""));
}
const sichern = () => { halte("merk", merk); merkStand(); };

export function merken() {
  const i = merk.findIndex((x) => gleich(x, hier));
  if (i >= 0) {
    const [w] = merk.splice(i, 1);
    sichern();
    return toast("Nicht mehr gemerkt", "Rückgängig", () => { merk.splice(i, 0, w); sichern(); });
  }
  merk.unshift(hier);
  sichern();
  if (!an()) return;
  gsap.fromTo("#merken .ic", { scale: 0.5 }, { scale: 1, duration: 0.45, ease: "back.out(3)", clearProps: "transform" });
  gsap.fromTo("[data-zahl]", { scale: 1.6 }, { scale: 1, duration: 0.4, ease: "back.out(2)", clearProps: "transform" });
}
export function merkListe() {
  blatt("Gemerkt", merk.length
    ? merk.map((x, i) => `<div class="merkz">${zeile(x)}<button class="kn" data-weg="${i}" aria-label="${esc(x.t)} entfernen">Weg</button></div>`).join("")
    : "<p>Noch leer. Tippe auf einer Seite oben auf „Merken“, dann findest du sie hier wieder.</p>");
}
$("#d-inhalt").addEventListener("click", (e) => {
  const w = e.target.closest("[data-weg]");
  if (!w) return;
  merk.splice(+w.dataset.weg, 1);
  sichern();
  gsap.to(w.parentNode, { height: 0, opacity: 0, overflow: "hidden", duration: an() ? 0.22 : 0, onComplete: merkListe });
});
/* In einem anderen Tab gemerkt: Zahl hier nachziehen. */
addEventListener("storage", (e) => { if (e.key === "bib-merk") { merk = lies("merk", []); merkStand(); } });
merkStand();
