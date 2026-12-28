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

  /* ---- Leiterplatte ---- */
  /* IPC-2221: I = k · ΔT^0,44 · A^0,725 mit A in Quadrat-Mil, k = 0,048 außen, 0,024 innen */
  leiterbahn({ i, dt, cu, lage }) {
    const um = 35 * cu, k = lage === 2 ? 0.024 : 0.048;
    const mil2 = Math.pow(i / (k * Math.pow(dt, 0.44)), 1 / 0.725);
    const b = (mil2 * 0.00064516) / (um / 1000);
    const mv = ((i * 0.0175 * 0.1) / (b * (um / 1000))) * 1000;
    const rat = b < 0.15 ? "Dünner als 0,15 mm lohnt nicht. Nimm 0,2 bis 0,25 mm, das kann jeder Fertiger."
      : b > 5 ? "Zu breit für eine Bahn. Nimm eine Kupferfläche, dickeres Kupfer oder mehrere Lagen."
      : "Hast du Platz, nimm das Doppelte.";
    return {
      out: `Mindestens ${de(b, 2)} mm breit`,
      hint: `${rat} Auf 100 mm Länge gehen in dieser Breite ${de(mv)} mV verloren.`,
      set: [["bahn", "width", Math.max(2, Math.min(340, b * 20)).toFixed(0)], ["bahn", "height", (6 * cu).toFixed(0)], ["bahn", "y", (60 - 6 * cu).toFixed(0)]],
    };
  },

  /* Microstrip nach Hammerstad, Kupferdicke vernachlässigt, εr = 4,4 */
  impedanz({ w, h }) {
    const er = 4.4, u = w / h;
    const e = (er + 1) / 2 + ((er - 1) / 2) / Math.sqrt(1 + 12 / u);
    const z = u <= 1 ? (60 / Math.sqrt(e)) * Math.log(8 / u + u / 4)
      : (120 * Math.PI) / (Math.sqrt(e) * (u + 1.393 + 0.667 * Math.log(u + 1.444)));
    const lage = z >= 45 && z <= 55 ? "Passt für 50 Ω." : z < 45 ? "Zu niedrig für 50 Ω: Bahn schmaler oder Masse weiter weg." : "Zu hoch für 50 Ω: Bahn breiter oder Masse näher.";
    return {
      out: `Etwa ${de(z)} Ω`,
      hint: `${lage} Überschlag für FR4 mit εr 4,4, auf etwa 5 % genau.`,
      set: [
        ["w", "width", (w * 40).toFixed(0)], ["w", "x", (180 - w * 20).toFixed(0)],
        ["h", "height", (h * 40).toFixed(0)], ["masse", "transform", `translate(0 ${(h * 40).toFixed(0)})`],
      ],
    };
  },

  /* ---- Strom im Haus: was ein Stromkreis mit B16 trägt ---- */
  steckdosen({ a, b, c }) {
    const w = a + b + c, i = w / 230;
    const hint = i <= 13 ? "Passt, auch auf Dauer."
      : i <= 16 ? "Geht, aber nicht stundenlang. Stecker und Steckdose werden warm."
      : i <= 18.1 ? "Zu viel. Die Sicherung hält das trotzdem lange aus, Kabel und Klemmen werden warm. Ein Gerät ausschalten."
      : i <= 23.2 ? "Zu viel. Die Sicherung kann erst nach einer Stunde auslösen. Ein Gerät ausschalten."
      : "Viel zu viel. Die Sicherung löst aus, je nach Strom nach Sekunden bis zu einer Stunde.";
    const x = (v) => (v * 340) / 7000;
    return {
      out: `${de(w)} W sind ${de(i, 1)} A von 16 A`,
      hint,
      set: [
        ["a", "width", x(a).toFixed(0)], ["b", "x", (10 + x(a)).toFixed(0)], ["b", "width", x(b).toFixed(0)],
        ["c", "x", (10 + x(a + b)).toFixed(0)], ["c", "width", x(c).toFixed(0)],
      ],
    };
  },
};
