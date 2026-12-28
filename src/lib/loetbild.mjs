/* ============================================================================
   Bausteine für die Zeichnungen im Modul Löten, gedacht für <Schaltung teile>.
   Farben kommen nur aus den Klassen: gr Platine, erf Kupfer, accs Lot,
   roh Bauteil und Werkzeug, he/hel Wärme, wal Luft.
   ========================================================================== */
export const rect = (k, x, y, b, h, rx = 0) => `<rect class="${k}" x="${x}" y="${y}" width="${b}" height="${h}" rx="${rx}"/>`;
export const pfad = (d, k = "w") => `<path class="${k}" d="${d}"/>`;
export const kreis = (k, x, y, r) => `<circle class="${k}" cx="${x}" cy="${y}" r="${r}"/>`;
/* Pfeil mit Spitze am Ende */
export const pfeil = (x1, y1, x2, y2, k = "acc") => {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 7;
  const e = (w) => `${(x2 - s * Math.cos(a + w)).toFixed(1)} ${(y2 - s * Math.sin(a + w)).toFixed(1)}`;
  return pfad(`M${x1} ${y1}L${x2} ${y2}M${e(0.5)}L${x2} ${y2}L${e(-0.5)}`, k);
};
/* Maßlinie mit Endstrichen, waagerecht oder senkrecht */
export const mass = (x1, y1, x2, y2) => y1 === y2
  ? pfad(`M${x1} ${y1}H${x2}M${x1} ${y1 - 5}v10M${x2} ${y1 - 5}v10`, "wt")
  : pfad(`M${x1} ${y1}V${y2}M${x1 - 5} ${y1}h10M${x1 - 5} ${y2}h10`, "wt");
export const text = (x, y, t, anker = "l", leise = false) =>
  `<text x="${x}" y="${y}"${leise ? ' class="l"' : ""} style="font-size:14px;text-anchor:${{ l: "start", m: "middle", e: "end" }[anker]}">${t}</text>`;
export const haken = (x, y) => pfad(`M${x} ${y}l5 6l10-13`, "good");
export const kreuz = (x, y) => pfad(`M${x} ${y - 6}l12 12M${x + 12} ${y - 6}l-12 12`, "badl");

/* Glatte Kurve ohne Überschwinger durch Stützpunkte [x, y] (monotone Hermite-Kurve) */
export function kurve(p, sx, sy, schritt = 5) {
  const n = p.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  const wert = (x) => {
    let i = 0;
    while (i < n - 2 && x > p[i + 1][0]) i++;
    const h = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / h;
    return (2 * t ** 3 - 3 * t ** 2 + 1) * p[i][1] + (t ** 3 - 2 * t ** 2 + t) * h * m[i] + (3 * t ** 2 - 2 * t ** 3) * p[i + 1][1] + (t ** 3 - t ** 2) * h * m[i + 1];
  };
  const punkte = [];
  for (let x = p[0][0]; x <= p[n - 1][0]; x += schritt) punkte.push([x, wert(x)]);
  return { d: "M" + punkte.map(([x, y]) => `${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`).join("L"), punkte };
}
