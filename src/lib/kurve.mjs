/* ============================================================================
   Kurven, Achsen und Zeitdiagramme als Bausteine für <Schaltung teile={[…]} />.
   Alles wird beim Build gerechnet. X und Y sind Skalen aus skala() oder log().
   Klassen für Linien: w (Text), acc (Akzent), wal (blau), hel (warm), grl (grün),
   gd (Hilfslinie). Klassen für Flächen: accs, wa, he, gr, so, fl0.
   ========================================================================== */
import { RECHNER } from "./rechner.mjs";
const r = (x) => +x.toFixed(1);
const FUELL = { acc: "accf", w: "f", wal: "waf", hel: "hef", grl: "grf", wt: "f" };

export const skala = (a, b, x0, x1) => (v) => x0 + ((v - a) / (b - a)) * (x1 - x0);
export const log = (a, b, x0, x1) => (v) => x0 + (Math.log10(v / a) / Math.log10(b / a)) * (x1 - x0);

/* Pfad durch f von a bis b. geo: Stützstellen in gleichen Verhältnissen (für log-Achsen) */
export const punkte = (f, a, b, X, Y, n = 120, geo = false) => {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const v = geo ? a * Math.pow(b / a, i / n) : a + ((b - a) * i) / n;
    d += (i ? "L" : "M") + r(X(v)) + " " + r(Y(f(v)));
  }
  return d;
};
export const linie = (d, k = "w", extra = "") => `<path class="${k}" d="${d}" ${extra}/>`;
export const strich = (d, k = "wt") => linie(d, k, 'stroke-dasharray="4 4"');
export const kurve = (f, a, b, X, Y, k = "acc", n = 120, geo = false, extra = "") => linie(punkte(f, a, b, X, Y, n, geo), k, extra);
/* Fläche zwischen Kurve und der Linie y = y0 (Bildpunkte) */
export const unter = (f, a, b, X, Y, y0, k = "wa", n = 80, geo = false) =>
  `<path class="${k}" style="stroke:none" d="${punkte(f, a, b, X, Y, n, geo)}L${r(X(b))} ${y0}L${r(X(a))} ${y0}Z"/>`;
export const flaeche = (x, y, b, h, k = "accs", rx = 4, extra = "") => `<rect class="${k}" x="${r(x)}" y="${r(y)}" width="${r(b)}" height="${r(h)}" rx="${rx}" ${extra}/>`;
export const punkt = (x, y, k = "accf", rad = 4.5) => `<circle class="${k}" cx="${r(x)}" cy="${r(y)}" r="${rad}"/>`;
export const ring = (x, y, rad, k = "w") => `<circle class="${k}" cx="${r(x)}" cy="${r(y)}" r="${rad}"/>`;
export const pfeil = (x1, y1, x2, y2, k = "acc") => {
  const w = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(w), s = Math.sin(w);
  const e = (l, q) => `${r(x2 - l * c - q * s)} ${r(y2 - l * s + q * c)}`;
  return `<path class="${k}" d="M${r(x1)} ${r(y1)}L${e(6, 0)}"/><path class="${FUELL[k] || "f"}" d="M${r(x2)} ${r(y2)}L${e(10, 4.5)}L${e(10, -4.5)}Z"/>`;
};
/* Doppelpfeil für Maße */
export const mass = (x1, y1, x2, y2, k = "wt") => pfeil((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, k) + pfeil((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, k);
/* anker: l, m, e · k: "l" grau, "hef" warm, "waf" blau, "grf" grün, "accf" Akzent */
export const wort = (x, y, t, anker = "l", k = "") =>
  `<text x="${r(x)}" y="${r(y)}"${k ? ` class="${k}"` : ""} style="font-size:14px;text-anchor:${{ l: "start", m: "middle", e: "end" }[anker]}">${t}</text>`;
/* Achsenkreuz: Ursprung (x0, y0), rechts bis x1, oben bis y1 */
export const achsen = (x0, y0, x1, y1, xn = "", yn = "") => pfeil(x0, y0, x1, y0, "w") + pfeil(x0, y0, x0, y1, "w") +
  (xn ? wort(x1, y0 + 17, xn, "e", "l") : "") + (yn ? wort(x0 + 8, y1 + 10, yn, "l", "l") : "");
/* Digitalsignal: folge ist eine Kette aus 0 und 1, jedes Zeichen dx breit, yL unten, yH oben */
export const digital = (folge, x0, dx, yL, yH, k = "acc") => {
  let d = `M${x0} ${folge[0] === "1" ? yH : yL}`;
  [...folge].forEach((z, i) => { d += `V${z === "1" ? yH : yL}H${r(x0 + (i + 1) * dx)}`; });
  return linie(d, k);
};
/* Startwerte der Schaubild-Teile eines Reglers, damit das Bild auch ohne JavaScript stimmt.
   felder: dieselbe Liste wie bei <Regler>. Ergebnis: { name: wert } */
export const anfang = (rechner, felder) =>
  Object.fromEntries((RECHNER[rechner](Object.fromEntries(felder.map((f) => [f.k, f.wert]))).set || []).map(([n, , w]) => [n, w]));
