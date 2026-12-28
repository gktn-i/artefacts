/* ============================================================================
   Kleiner Formelsatz: macht aus einer kurzen Schreibweise MathML.
     U_aus = U_ein · {R_2}/{R_1 + R_2}      Bruch nur mit geschweiften Klammern
     x^2, e^{−t/τ}, R_{DS(on)}              hoch und tief, längere Teile in { }
   Bewusst ohne Wurzelhaken (√ bleibt ein Zeichen): Nicht jedes Handy hat eine
   Matheschrift, Brüche und Indizes klappen trotzdem überall.
   ========================================================================== */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const BUCHST = /[\p{L}°∞Δ%']/u, ZIFFER = /[0-9]/;

export function formel(quelle) {
  let i = 0;
  const reihe = (ende) => {
    let aus = "";
    while (i < quelle.length && quelle[i] !== ende) aus += glied();
    i++;
    return `<mrow>${aus}</mrow>`;
  };
  const kurz = () => {
    if (quelle[i] === "{") { i++; return reihe("}"); }
    let s = "";
    while (i < quelle.length && /[\p{L}0-9∞]/u.test(quelle[i])) s += quelle[i++];
    return `<mi mathvariant="normal">${esc(s)}</mi>`;
  };
  const glied = () => {
    const c = quelle[i];
    if (c === " ") { i++; return ""; }
    let a;
    if (c === "{") {
      i++;
      a = reihe("}");
      if (quelle[i] === "/" && quelle[i + 1] === "{") {
        i += 2;
        a = `<mfrac>${a}${reihe("}")}</mfrac>`;
      }
    } else if (ZIFFER.test(c)) {
      let s = "";
      while (i < quelle.length && /[0-9,.]/.test(quelle[i])) s += quelle[i++];
      a = `<mn>${s}</mn>`;
      if (quelle[i] === " " && BUCHST.test(quelle[i + 1] || "")) a += '<mspace width="0.2em"></mspace>';
    } else if (BUCHST.test(c)) {
      let s = "";
      while (i < quelle.length && BUCHST.test(quelle[i])) s += quelle[i++];
      a = `<mi mathvariant="normal">${esc(s)}</mi>`;
      if (/^(cos|sin)$/.test(s)) a += '<mspace width="0.2em"></mspace>';
    } else {
      const vorher = quelle.slice(0, i).trimEnd().slice(-1);
      i++;
      a = c === "−" && /^[=({]?$/.test(vorher) ? '<mo form="prefix" lspace="0" rspace="0">−</mo>' : `<mo stretchy="false">${esc(c)}</mo>`;
    }
    let tief = "", hoch = "";
    while (quelle[i] === "_" || quelle[i] === "^") {
      if (quelle[i++] === "_") tief = kurz(); else hoch = kurz();
    }
    return tief && hoch ? `<msubsup>${a}${tief}${hoch}</msubsup>` : tief ? `<msub>${a}${tief}</msub>` : hoch ? `<msup>${a}${hoch}</msup>` : a;
  };
  let aus = "";
  while (i < quelle.length) aus += glied();
  return `<math displaystyle="true" style="font-family:inherit">${aus}</math>`;
}

/* "U_aus=Spannung in V; R=Widerstand in Ω" als lesbare Zeile. Teile ohne "=" bleiben, wie sie sind */
export const buchstaben = (s) =>
  s.split(";").map((t) => {
    if (!t.includes("=")) return t.trim();
    const [z, ...rest] = t.trim().split("=");
    const m = z.match(/^([^_]+)_(.+)$/);
    return `<b>${m ? `${m[1]}<sub>${m[2]}</sub>` : z}</b>&nbsp;${rest.join("=")}`;
  }).join(", ");

/* K_S, T_n und Ähnliches im Fließtext tief setzen */
export const tief = (s) => s.replace(/\b([A-Zφ])_([A-Za-z0-9]+)/g, "$1<sub>$2</sub>");
