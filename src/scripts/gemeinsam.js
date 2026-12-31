/* Kleine Helfer für alle Skripte der Oberfläche. */
import { gsap } from "gsap";

export { gsap };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const ic = (n) => `<svg class="ic i-${n}" aria-hidden="true"><use href="#i-${n}"></use></svg>`;

const ruhig = matchMedia("(prefers-reduced-motion: reduce)");
/* Sind Animationen auf dem Gerät erlaubt? */
export const an = () => !ruhig.matches;

/* Gemerkt und Zuletzt liegen nur auf diesem Gerät. */
export const lies = (k, sonst) => {
  try { return JSON.parse(localStorage.getItem("bib-" + k)) || sonst; } catch { return sonst; }
};
export const halte = (k, v) => {
  try { localStorage.setItem("bib-" + k, JSON.stringify(v)); } catch {}
};

/* Eintrag: { f: Datei, h: Abschnitt, t: Titel, m: Thema, b: Bereich } */
export const zeile = (x) =>
  `<a class="zeile" href="${esc(x.f)}#${esc(x.h)}"><i class="punkt" data-b="${esc(x.b)}"></i><span><b>${esc(x.t)}</b><small>${esc(x.m)}</small></span>${ic("vor")}</a>`;
export const gleich = (a, b) => a.f === b.f && a.h === b.h;
