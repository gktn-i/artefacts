/* Suche und Blatt sind native <dialog>. Das Blatt kommt auf dem Handy von
   unten und lässt sich nach unten wegwischen. */
import { $, an, gsap } from "./gemeinsam.js";

export const dSuche = $("#d-suche"), dBlatt = $("#d-blatt");
const handy = () => innerWidth < 960;

export function oeffne(d) {
  if (d.open) return;
  d.showModal();
  if (!an()) return;
  gsap.killTweensOf(d);
  if (d === dBlatt && handy()) gsap.fromTo(d, { y: d.offsetHeight }, { y: 0, duration: 0.34, ease: "power3.out", clearProps: "transform" });
  else gsap.fromTo(d, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.18, clearProps: "all" });
}
export function schliesse(d) {
  if (!d.open) return;
  const zu = () => { d.close(); gsap.set(d, { clearProps: "all" }); };
  if (!an()) return zu();
  gsap.killTweensOf(d);
  gsap.to(d, d === dBlatt && handy() ? { y: d.offsetHeight, duration: 0.22, ease: "power2.in", onComplete: zu } : { opacity: 0, duration: 0.12, onComplete: zu });
}
export function blatt(titel, html) {
  $("#d-titel").textContent = titel;
  $("#d-inhalt").innerHTML = html;
  oeffne(dBlatt);
}

for (const d of [dSuche, dBlatt]) {
  d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-zu]")) schliesse(d); });
  d.addEventListener("cancel", (e) => { e.preventDefault(); schliesse(d); });
}

const kopf = $(".d-kopf");
let y0 = null, t0 = 0;
kopf.addEventListener("pointerdown", (e) => {
  if (!handy() || e.target.closest("button")) return;
  y0 = e.clientY; t0 = e.timeStamp; kopf.setPointerCapture(e.pointerId);
});
kopf.addEventListener("pointermove", (e) => { if (y0 !== null) gsap.set(dBlatt, { y: Math.max(0, e.clientY - y0) }); });
const los = (e) => {
  if (y0 === null) return;
  const weg = e.clientY - y0, tempo = weg / Math.max(1, e.timeStamp - t0);
  y0 = null;
  if (weg > 110 || (weg > 24 && tempo > 0.5)) schliesse(dBlatt);
  else gsap.to(dBlatt, { y: 0, duration: 0.2, clearProps: "transform" });
};
kopf.addEventListener("pointerup", los);
kopf.addEventListener("pointercancel", los);

let uhr;
export function toast(text, knopf, tun) {
  const e = $("#toast");
  e.innerHTML = "<span></span><button></button>";
  $("span", e).textContent = text;
  $("button", e).textContent = knopf;
  const zu = () => gsap.to(e, { yPercent: 200, duration: an() ? 0.22 : 0, onComplete: () => gsap.set(e, { visibility: "hidden" }) });
  $("button", e).onclick = () => { tun(); zu(); };
  gsap.killTweensOf(e);
  gsap.set(e, { visibility: "visible", transform: "none", xPercent: -50, x: 0, y: 0 });
  gsap.fromTo(e, { yPercent: 200 }, { yPercent: 0, duration: an() ? 0.35 : 0, ease: "power3.out" });
  clearTimeout(uhr);
  uhr = setTimeout(zu, 5000);
}
