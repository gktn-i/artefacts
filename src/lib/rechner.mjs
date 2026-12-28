/* ============================================================================
   Rechner für Survival, Wetter und Physik.
   Jede Funktion bekommt die Reglerwerte und liefert
     out   Ergebnis in einem Satz
     hint  Einordnung
     set   optional: [[data-r, Attribut, Wert], …] für das Schaubild daneben
   Läuft beim Build (Startwerte stehen im HTML) und im Browser.
   ========================================================================== */
const G = 9.81;
const de = (x, n = 0) => x.toLocaleString("de-DE", { minimumFractionDigits: n, maximumFractionDigits: n });

export const RECHNER = {
  vorrat({ personen, tage }) {
    const l = personen * tage * 2;
    return {
      out: `${de(l)} Liter Wasser und rund ${de(personen * tage * 2200)} kcal Essen`,
      hint: `Das sind ${de(Math.ceil(l / 9))} Kästen mit 6 × 1,5 Litern. Ein halber Liter pro Person und Tag ist darin schon fürs Kochen gedacht. Waschen und Toilettenspülung kommen extra.`,
    };
  },

  windchill({ temp, wind }) {
    const p = Math.pow(wind, 0.16);
    const w = wind < 5 ? temp : Math.min(temp, 13.12 + 0.6215 * temp - 11.37 * p + 0.3965 * temp * p);
    const stufe = w > 0 ? "Unangenehm, aber mit Jacke kein Problem."
      : w > -10 ? "Mütze und Handschuhe anziehen, winddichte Schicht nach außen."
      : w > -27 ? "Unterkühlung droht ohne trockene, winddichte Kleidung."
      : "Erfrierungen an freier Haut sind in 10 bis 30 Minuten möglich.";
    return { out: `Fühlt sich an wie ${de(w)} °C`, hint: stufe };
  },

  gewitter({ sek }) {
    const km = sek * 0.343;
    const nah = sek <= 30;
    return {
      out: `Der Blitz war etwa ${de(km, 1)} km entfernt`,
      hint: nah
        ? "Unter 30 Sekunden heißt: sofort Schutz suchen. Der nächste Blitz kann schon bei dir einschlagen."
        : "Noch über 10 km weg. Jetzt ist die Zeit, um in Ruhe zum Auto oder ins Haus zu gehen.",
      set: [["ich", "transform", `translate(${Math.min(330, 70 + km * 17).toFixed(0)} 0)`]],
    };
  },

  hebel({ last, lastarm, kraftarm }) {
    const n = (last * G * lastarm) / kraftarm;
    /* Balken 340 breit: linker Rand 30, Drehpunkt teilt nach Armlängen. */
    const x = 30 + (340 * lastarm) / (lastarm + kraftarm);
    return {
      out: `Du drückst mit ${de(n)} N. Das fühlt sich an wie ${de(n / G, 1)} kg`,
      hint: `Der Hebel macht dich ${de(kraftarm / lastarm, 1)}-mal so stark. Dafür musst du dein Ende auch ${de(kraftarm / lastarm, 1)}-mal so weit bewegen.`,
      set: [["dreh", "transform", `translate(${x.toFixed(0)} 0)`]],
    };
  },

  flaschenzug({ last, seile }) {
    const e = 0.95;
    let s = 0;
    for (let i = 1; i <= seile; i++) s += Math.pow(e, i);
    const ideal = last / seile;
    return {
      out: `Du ziehst etwa ${de(last / s, 1)} kg statt ${de(last)} kg`,
      hint: `Ohne Reibung wären es ${de(ideal, 1)} kg, gerechnet ist mit 5 % Verlust je Rolle. Um die Last 1 m zu heben, ziehst du ${de(seile)} m Seil.`,
    };
  },

  druck({ tiefe }) {
    const u = tiefe * 0.0981;
    return {
      out: `Wasserdruck ${de(u, 2)} bar, zusammen mit der Luft ${de(u + 1.013, 2)} bar`,
      hint: `Auf eine Handfläche (100 cm²) drückt das Wasser so stark wie ${de(u * 101.97)} kg. Du merkst es kaum, weil dein Körper von innen genauso dagegendrückt. Nur Luft in Ohren und Lunge wird zusammengepresst.`,
      set: [["taucher", "transform", `translate(0 ${(tiefe * 4).toFixed(0)})`]],
    };
  },

  widder({ zufluss, fall, hoch }) {
    if (hoch <= fall) return { out: "Dafür brauchst du keine Pumpe", hint: "Das Ziel liegt nicht höher als die Quelle. Ein einfacher Schlauch reicht." };
    if (hoch / fall > 12) return { out: "So hoch schafft er es nicht zuverlässig", hint: "Ab etwa dem Zwölffachen der Fallhöhe kommt praktisch nichts mehr oben an. Du brauchst mehr Gefälle." };
    const l = zufluss * (fall / hoch) * 0.5;
    return {
      out: `Oben kommen etwa ${de(l * 1440)} Liter pro Tag an`,
      hint: `Das sind ${de(l, 1)} von ${de(zufluss)} Litern pro Minute. Der Rest läuft unten weiter und liefert den Schwung. Gerechnet mit 50 % Wirkungsgrad, je nach Bau und Höhe schwankt er stark.`,
    };
  },

  kuehlen({ temp, feuchte }) {
    const T = temp, R = feuchte;
    /* Feuchtkugeltemperatur nach Stull (2011) */
    const w = T * Math.atan(0.151977 * Math.sqrt(R + 8.313659)) + Math.atan(T + R) - Math.atan(R - 1.676331)
      + 0.00391838 * Math.pow(R, 1.5) * Math.atan(0.023101 * R) - 4.686035;
    const d = Math.max(0, T - w);
    return {
      out: `Tiefer als ${de(Math.min(T, w))} °C geht es nicht`,
      hint: d < 4 ? "Zu feucht. Das Wasser verdunstet kaum, der Aufwand lohnt sich nicht."
        : `In der Praxis erreichst du etwa die Hälfte bis zwei Drittel, also ${de(T - d * 0.66)} bis ${de(T - d * 0.5)} °C. ${R < 40 ? "Gute Bedingungen, die Luft ist trocken." : "Es hilft ein wenig."}`,
    };
  },

  strom({ watt, stunden, cent }) {
    const k = (watt * stunden * 365) / 1000;
    return {
      out: `${de(k)} kWh und ${de((k * cent) / 100)} € im Jahr`,
      hint: `Pro Tag sind das ${de((watt * stunden) / 1000, 2)} kWh. Mit einem Fahrrad-Generator müsstest du dafür etwa ${de((watt * stunden) / 100, 1)} Stunden mit 100 Watt treten.`,
    };
  },

  bremsweg({ tempo, belag }) {
    const a = { 1: 7.5, 2: 5, 3: 2.5, 4: 1 }[belag];
    const name = { 1: "trocken", 2: "nass", 3: "Schnee", 4: "Glatteis" }[belag];
    const v = tempo / 3.6, r = v, b = (v * v) / (2 * a);
    const max = Math.max(100, r + b);
    return {
      out: `${de(r + b)} Meter bis zum Stillstand (${name})`,
      hint: `${de(r)} m rollst du in der Schrecksekunde ungebremst, ${de(b)} m bremst du. Bei doppeltem Tempo wird der Bremsweg viermal so lang.`,
      set: [
        ["reaktion", "width", ((r / max) * 360).toFixed(0)],
        ["bremsen", "x", (20 + (r / max) * 360).toFixed(0)],
        ["bremsen", "width", ((b / max) * 360).toFixed(0)],
      ],
    };
  },

  /* ---- Elektronik ---- */
  teiler({ u, r1, r2 }) {
    const ab = (u * r2) / (r1 + r2);
    const ma = u / (r1 + r2);
    const pin = ab > 5.5 ? "Zu viel für jeden üblichen Pin. R1 größer wählen."
      : ab > 3.6 ? "Zu viel für 3,3-V-Pins, passend für 5-V-Eingänge."
      : ab >= 2.8 && ab <= 3.4 ? "Passt für einen 3,3-V-Eingang."
      : "Ungefährlich für 3,3-V-Eingänge.";
    const strom = ma > 10 ? " Durch den Teiler fließt viel Strom, nimm zehnmal größere Widerstände." : "";
    return { out: `${de(ab, 2)} V am Abgriff, ${de(ma, 2)} mA fließen dauernd`, hint: pin + strom };
  },

  /* ---- Bauteile ---- */
  /* Ringe als Farbnummer 0 bis 9, Faktor von 0 (Silber, 0,01) bis 8 (Blau, 1 Mio) */
  farbcode({ a, b, f }) {
    const farbe = ["#1d1d1b", "#7b4a26", "#c8322b", "#e57a1f", "#ecc92f", "#3e8e41", "#2f6db5", "#7d4fa0", "#8b8d90", "#f4f3ef"];
    const faktor = ["#b9bcc0", "#c9a14a", ...farbe];
    const r = (a * 10 + b) * Math.pow(10, f - 2);
    const wert = r >= 1e6 ? `${de(r / 1e6, r % 1e6 ? 1 : 0)} MΩ` : r >= 1000 ? `${de(r / 1000, r % 1000 ? 1 : 0)} kΩ` : `${de(r, r < 10 ? (r < 1 ? 2 : 1) : 0)} Ω`;
    const e12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82], e24 = [11, 13, 16, 20, 24, 30, 36, 43, 51, 62, 75, 91];
    const z = a * 10 + b;
    return {
      out: `${wert}`,
      hint: e12.includes(z) ? "Üblicher Wert (Reihe E12), überall zu bekommen."
        : e24.includes(z) ? "Wert aus der Reihe E24, etwas seltener."
        : "Diesen Wert gibt es nicht zu kaufen. Vielleicht liest du von der falschen Seite.",
      set: [["ring1", "style", `fill:${farbe[a]}`], ["ring2", "style", `fill:${farbe[b]}`], ["ring3", "style", `fill:${faktor[f]}`]],
    };
  },

  ledwiderstand({ u, uf, ma }) {
    const rest = u - uf;
    if (rest < 0.3) return { out: "Die Spannung reicht nicht", hint: "Die LED braucht mehr, als die Quelle liefert. Weniger LEDs in Reihe oder höhere Spannung nehmen." };
    const r = (rest / ma) * 1000;
    const reihe = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, 100];
    const d = Math.pow(10, Math.floor(Math.log10(r)) - 1);
    const wahl = reihe.find((x) => x * d >= r - 1e-9) * d;
    const p = (rest * rest) / wahl;
    const text = wahl >= 1000 ? `${de(wahl / 1000, wahl % 1000 ? 1 : 0)} kΩ` : `${de(wahl, wahl < 10 ? 1 : 0)} Ω`;
    return {
      out: `${text} nehmen, es fließen ${de((rest / wahl) * 1000, 1)} mA`,
      hint: `Gerechnet ${de(r)} Ω, aufgerundet auf den nächsten Wert der Reihe E12. Der Widerstand wird mit ${de(p * 1000)} mW warm, ${p < 0.125 ? "0,25 W reichen." : p < 0.5 ? "nimm 1 W." : "besser einen Konstantstromtreiber nehmen."}`,
    };
  },

  reglerwaerme({ ein, aus, ma }) {
    const p = Math.max(0, ein - aus) * ma / 1000;
    const t = 25 + p * 65;
    const eta = Math.min(100, (aus / ein) * 100);
    const urteil = ein < aus + 1 ? "Der Eingang liegt zu nah am Ausgang. Ein 7805 oder LM317 braucht 2 bis 3 V mehr, ein LDO weniger."
      : t < 85 ? "Geht ohne Kühlkörper."
      : t < 125 ? "Grenzwertig. Kühlkörper nehmen oder Schaltregler."
      : "Zu heiß. Der Regler schaltet ab. Schaltregler nehmen.";
    return {
      out: `${de(p, 1)} W Wärme, etwa ${de(t)} °C im Chip`,
      hint: `${urteil} Vom Strom kommen ${de(eta)} % der Energie am Ausgang an.`,
      set: [["waerme", "width", Math.min(300, (Math.min(t, 175) - 25) * 2).toFixed(0)]],
    };
  },
};
