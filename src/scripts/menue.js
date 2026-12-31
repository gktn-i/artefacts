/* Menü fürs Handy: oben alle Bereiche, darunter die Themen des gewählten
   Bereichs mit ihren Seiten. Man ist nie weiter als drei Tipper von jeder Seite
   entfernt. Die Bereiche kommen aus den Reitern, die Seiten aus dem
   Verzeichnis der Suche. */
import { $, $$, esc, ic } from "./gemeinsam.js";
import { blatt, dBlatt, schliesse } from "./dialoge.js";

let verz;
const laden = () => (verz ||= fetch("/suche/seiten.json").then((r) => { if (!r.ok) throw r; return r.json(); }).catch((e) => { verz = null; throw e; }));
const datei = location.pathname.split("/").pop().replace(/(\.html)?$/, ".html");

async function zeige(b) {
  const ziel = $("#m-themen"), l = $(`#reiter [data-b="${b}"]`);
  for (const a of $$(".m-bereiche a")) a.setAttribute("aria-pressed", a.dataset.b === b);
  ziel.dataset.b = b;
  const kopf = `<a class="m-alle" href="${l.getAttribute("href")}">${b === "rechner" ? "Alle Rechner" : "Übersicht " + esc(l.textContent)}${ic("vor")}</a>`;
  ziel.innerHTML = kopf;
  if (b === "rechner") return;
  let v;
  try { v = await laden(); } catch { return; }
  if (ziel.dataset.b !== b) return;
  const hier = $(".msec.an")?.dataset.sec, th = v.themen.filter((t) => t.b === b);
  ziel.innerHTML = kopf + th.map((t) => `<details${t.f === datei || th.length === 1 ? " open" : ""}><summary>${esc(t.n)}${ic("ab")}</summary><div class="seitenliste">${t.s.map((s) =>
    `<a href="${esc(t.f)}#${esc(s[0])}"${t.f === datei && s[0] === hier ? ' aria-current="page"' : ""}>${esc(s[1])}</a>`).join("")}</div></details>`).join("");
}

export function menue() {
  blatt("Menü", `<div class="m-bereiche">${$$("#reiter a").map((a) => `<a role="button" href="${a.getAttribute("href")}" data-b="${a.dataset.b}">${esc(a.textContent)}</a>`).join("")}</div><div id="m-themen"></div><button class="m-farbe" data-tu="farbe"><span class="zu-hell">Heller Modus</span><span class="zu-dunkel">Dunkler Modus</span>${ic("sonne")}${ic("mond")}</button>`);
  const b = document.body.dataset.b;
  if (b) zeige(b);
}
$("#d-inhalt").addEventListener("click", (e) => {
  const a = e.target.closest(".m-bereiche a");
  if (a) { e.preventDefault(); return void zeige(a.dataset.b); }
  /* Ziel auf derselben Seite: Das Blatt muss selbst zugehen */
  if (e.target.closest("#m-themen a")) schliesse(dBlatt);
});
