/* ============================================================================
   Schaltzeichen (IEC) als kleine Bausteine für <Schaltung teile={[…]} />.
   Zweipole starten bei (x, y) und sind immer 50 lang:
     dir "r" = nach rechts, "u" = nach unten, "l" = nach links, "o" = nach oben.
   Damit passt alles auf ein Raster von 50. Dioden und LEDs leiten in dir-Richtung.
   ========================================================================== */
const WINKEL = { r: 0, u: 90, l: 180, o: 270 };
const lage = (x, y, dir, inhalt) => `<g transform="translate(${x} ${y}) rotate(${WINKEL[dir]})">${inhalt}</g>`;
const p = (d, k = "w") => `<path class="${k}" d="${d}"/>`;

/* ---- Leitung, Knoten, Text ---- */
export const leitung = (d) => p(d);
export const akzent = (d) => p(d, "acc");
export const knoten = (x, y) => `<circle class="f" cx="${x}" cy="${y}" r="3.5"/>`;
/* anker: "l" beginnt bei x, "m" sitzt mittig, "e" endet bei x · leise: graue Nebenangabe */
export const text = (x, y, t, anker = "l", leise = false) =>
  `<text x="${x}" y="${y}"${leise ? ' class="l"' : ""} style="font-size:14px;text-anchor:${{ l: "start", m: "middle", e: "end" }[anker]}">${t}</text>`;

/* ---- Zweipole ---- */
export const widerstand = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h10M40 0h10M10-7h30v14H10z"));
export const kondensator = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h21M29 0h21M21-13v26M29-13v26"));
/* Elko: Plus liegt am Anfang */
export const elko = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h19M31 0h19M19-13h5v26h-5zM12-14v8M8-10h8") + `<path class="f" d="M27-13h4v26h-4z"/>`);
export const spule = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h9a4 4 0 0 1 8 0a4 4 0 0 1 8 0a4 4 0 0 1 8 0a4 4 0 0 1 8 0h9"));
export const diode = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h17M33 0h17M17-9v18L33 0zM33-9V9"));
export const schottky = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h17M33 0h17M17-9v18L33 0zM28-6v-3h5V9h5V6"));
export const zdiode = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h17M33 0h17M17-9v18L33 0zM28-9h5V9h5"));
export const led = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h17M33 0h17M17-9v18L33 0zM33-9V9") + p("M22-13l6-8M23-21h5v5M31-13l6-8M32-21h5v5", "acc"));
export const schalter = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h12M38 0h12M12 0l24-12") + `<circle class="f" cx="12" r="3"/><circle class="f" cx="38" r="3"/>`);
export const taster = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h12M38 0h12M10-9h30M25-9v-9M19-18h12") + `<circle class="f" cx="12" r="3"/><circle class="f" cx="38" r="3"/>`);
export const sicherung = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h50M10-7h30v14H10z"));
/* Batterie: Plus (langer Strich) liegt am Anfang */
export const batterie = (x, y, dir = "u") => lage(x, y, dir, p("M0 0h21M29 0h21M21-14v28") + `<path class="f" d="M28-7h4V7h-4z"/>`);
/* Kreis mit Buchstabe: M Motor, V Spannungsmesser, A Strommesser */
export const kreis = (x, y, dir, t) => lage(x, y, dir, p("M0 0h9M41 0h9M9 0a16 16 0 1 1 32 0a16 16 0 1 1-32 0")) +
  text(x + { r: 25, u: 0, l: -25, o: 0 }[dir], y + { r: 5, u: 30, l: 5, o: -20 }[dir], t, "m");
export const lampe = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h9M41 0h9M9 0a16 16 0 1 1 32 0a16 16 0 1 1-32 0M13.7-11.3l22.6 22.6M36.3-11.3L13.7 11.3"));

/* ---- Versorgung ---- */
export const masse = (x, y) => p(`M${x} ${y}v8M${x - 12} ${y + 8}h24M${x - 7} ${y + 13}h14M${x - 3} ${y + 18}h6`);
export const plus = (x, y, t) => p(`M${x} ${y}v-8M${x - 9} ${y - 8}h18`) + text(x, y - 14, t, "m");

/* ---- Halbleiter mit drei Beinen. Steueranschluss links bei (x, y),
        die anderen beiden bei (x+40, y-25) oben und (x+40, y+25) unten ---- */
/* N-Kanal: oben Drain, unten Source */
export const nmos = (x, y) => lage(x, y, "r", p("M0 0h20M20-14v28M26-18v9M26-4.500v9M26 9v9M26-13.500h14V-25M26 13.500h14V25M34 0h6v13.500") + `<path class="f" d="M26 0l9-4.500v9z"/>`);
/* P-Kanal: oben Source, unten Drain */
export const pmos = (x, y) => lage(x, y, "r", p("M0 0h20M20-14v28M26-18v9M26-4.500v9M26 9v9M26-13.500h14V-25M26 13.500h14V25M26 0h14v-13.500") + `<path class="f" d="M37 0l-9-4.500v9z"/>`);
/* NPN: oben Kollektor, unten Emitter */
export const npn = (x, y) => lage(x, y, "r", p("M0 0h22M22-14v28M22-6l18-9v-10M22 6l18 9v10") + `<path class="f" d="M38 14l-9.500-.5 4-7.500z"/>`);
/* PNP: oben Emitter, unten Kollektor */
export const pnp = (x, y) => lage(x, y, "r", p("M0 0h22M22-14v28M22-6l18-9v-10M22 6l18 9v10") + `<path class="f" d="M25-7.500l9.500-.5-4-7.500z"/>`);

/* ---- Kästen ---- */
/* Operationsverstärker: Eingänge links bei (x, y-15) und (x, y+15), Ausgang bei (x+70, y).
   plusOben tauscht die Eingänge */
export const opv = (x, y, plusOben = false) => p(`M${x} ${y - 15}h12M${x} ${y + 15}h12M${x + 12} ${y - 32}v64l46-32zM${x + 58} ${y}h12`) +
  text(x + 21, y - 10, plusOben ? "+" : "−", "m") + text(x + 21, y + 20, plusOben ? "−" : "+", "m");
export const kasten = (x, y, b, h, t, zweite) => `<rect class="accs" x="${x}" y="${y}" width="${b}" height="${h}" rx="6"/>` +
  (zweite ? text(x + b / 2, y + h / 2 - 3, t, "m") + text(x + b / 2, y + h / 2 + 14, zweite, "m", true) : text(x + b / 2, y + h / 2 + 5, t, "m"));

/* ---- Weitere Zweipole, ebenfalls 50 lang ---- */
export const widerstandUS = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h10l2.500-7 5 14 5-14 5 14 5-14 5 14 2.500-7h10"));
export const poti = (x, y, dir = "r") => widerstand(x, y, dir) + lage(x, y, dir, p("M25-24v11") + `<path class="f" d="M25-7l-4-8h8z"/>`);
export const thermistor = (x, y, dir = "r") => widerstand(x, y, dir) + lage(x, y, dir, p("M8 12h6L38-13"));
export const ldr = (x, y, dir = "r") => widerstand(x, y, dir) + lage(x, y, dir, p("M11-24l7 12M19-18l-1 6-5-3M24-24l7 12M32-18l-1 6-5-3", "acc"));
export const quarz = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h17M33 0h17M17-9v18M33-9v18M21-11h8v22h-8z"));
export const wechsel = (x, y, dir = "r") => lage(x, y, dir, p("M0 0h9M41 0h9M9 0a16 16 0 1 1 32 0a16 16 0 1 1-32 0M16 0c3-10 6-10 9 0s6 10 9 0"));

/* ---- Bauteile mit mehr Anschlüssen, x links, y in der Mitte, etwa 50 breit und 40 hoch ---- */
export const relais = (x, y) => lage(x, y, "r", p("M9-18v9M9 9v9M0-9h18v18H0zM40-18v8M40 18v-8M40 10L30-9") + `<path class="w" style="stroke-dasharray:3 4" d="M18 0h16"/>`);
export const trafo = (x, y) => lage(x, y, "r", p("M4-18h6a4.500 4.500 0 0 1 0 9a4.500 4.500 0 0 1 0 9a4.500 4.500 0 0 1 0 9a4.500 4.500 0 0 1 0 9h-6M46-18h-6a4.500 4.500 0 0 0 0 9a4.500 4.500 0 0 0 0 9a4.500 4.500 0 0 0 0 9a4.500 4.500 0 0 0 0 9h6M22-18v36M28-18v36"));
export const optokoppler = (x, y) => lage(x, y, "r", p("M6-20h40v40H6zM0-13h14v7M14 5v8H0M8-6h12L14 5zM8 5h12M34-9v18M34-3l7-6v-4h9M34 3l7 6v4h9") + p("M22-4h7l-3-3M22 3h7l-3-3", "acc") + `<path class="f" d="M42 11l-7-1 4-5z"/>`);
export const chip = (x, y) => lage(x, y, "r", p("M10-18h30v36H10zM0-10h10M0 0h10M0 10h10M40-10h10M40 0h10M40 10h10M21-18a4 4 0 0 0 8 0"));
export const stecker = (x, y) => lage(x, y, "r", p("M0-12h18M0 0h18M0 12h18M14-20h18v40H14z") + `<circle class="f" cx="22" cy="-12" r="3"/><circle class="f" cx="22" r="3"/><circle class="f" cx="22" cy="12" r="3"/>`);
export const lautsprecher = (x, y) => lage(x, y, "r", p("M0-5h14M0 5h14M14-10h9v20h-9zM23-10l12-9v38l-12-9z"));
/* Antenne: Anschluss unten bei (x, y) · Versorgungspfeil: Anschluss unten bei (x, y) */
export const antenne = (x, y) => p(`M${x} ${y}v-34M${x} ${y - 14}l-13-18M${x} ${y - 14}l13-18`);
export const pfeilPlus = (x, y, t) => p(`M${x} ${y}v-15M${x - 6} ${y - 9}l6-7 6 7`) + (t ? text(x, y - 22, t, "m") : "");
/* Nummer im Kreis, um im Bild auf eine Erklärung zu verweisen */
export const nummer = (x, y, n) => `<circle class="accf" cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${y + 5}" style="font-size:14px;font-weight:700;fill:var(--surface);text-anchor:middle">${n}</text>`;

/* ---- Zeichnungen: Flächen, Linien und Wörter mit beliebiger Klasse (Kupfer, Kabelfarben, Zonen) ---- */
export const linie = (klasse, d) => p(d, klasse);
export const flaeche = (klasse, x, y, b, h, rx = 0) => `<rect class="${klasse}" x="${x}" y="${y}" width="${b}" height="${h}" rx="${rx}"/>`;
export const punkt = (klasse, x, y, r) => `<circle class="${klasse}" cx="${x}" cy="${y}" r="${r}"/>`;
export const wort = (x, y, t, anker = "l", klasse = "") =>
  `<text x="${x}" y="${y}" class="${klasse}" style="font-family:var(--sans);font-size:14px;text-anchor:${{ l: "start", m: "middle", e: "end" }[anker]}">${t}</text>`;
/* Pfeilspitze, Spitze liegt bei (x, y) */
export const spitze = (x, y, dir = "r", klasse = "accf") => lage(x, y, dir, p("M0 0l-9-5v10z", klasse));
/* Maßlinie waagerecht von x1 bis x2 mit Text darunter */
export const mass = (x1, x2, y, t) => p(`M${x1} ${y - 5}v10M${x2} ${y - 5}v10M${x1} ${y}H${x2}`, "wt") + text((x1 + x2) / 2, y + 19, t, "m", true);

/* ---- Logikgatter nach IEC 60617: Kasten 40 × 50, linke obere Ecke bei (x, y).
        Eingänge links bei y+12 und y+38 (NICHT: y+25), Ausgang rechts bei (x+60, y+25).
        typ: und, oder, xor, nicht, nand, nor, xnor ---- */
export const gatter = (x, y, typ) => {
  const zeichen = { und: "&amp;", nand: "&amp;", oder: "≥1", nor: "≥1", xor: "=1", xnor: "=1", nicht: "1" }[typ];
  const neg = ["nicht", "nand", "nor", "xnor"].includes(typ);
  return `<rect class="accs" x="${x}" y="${y}" width="40" height="50" rx="2"/>` + text(x + 20, y + 30, zeichen, "m") +
    p(typ === "nicht" ? `M${x - 20} ${y + 25}h20` : `M${x - 20} ${y + 12}h20M${x - 20} ${y + 38}h20`) +
    (neg ? `<circle class="w" cx="${x + 44}" cy="${y + 25}" r="4"/>` + p(`M${x + 48} ${y + 25}h12`) : p(`M${x + 40} ${y + 25}h20`));
};
