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

  /* ---- Robotik, Drohnen und Funk ---------------------------------------- */
  arm({ g1, g2 }) {
    const L1 = 110, L2 = 90, a = (g1 * Math.PI) / 180, b = a + (g2 * Math.PI) / 180;
    const x1 = 110 + L1 * Math.cos(a), y1 = 190 - L1 * Math.sin(a);
    const x2 = x1 + L2 * Math.cos(b), y2 = y1 - L2 * Math.sin(b);
    const r = Math.hypot(x2 - 110, y2 - 190);
    return {
      out: `Spitze bei x = ${de((x2 - 110) / 10, 1)} cm, y = ${de((190 - y2) / 10, 1)} cm`,
      hint: `Abstand zur Schulter ${de(r / 10, 1)} cm von höchstens 20 cm. ${Math.abs(g2) < 8 ? "Der Arm ist fast gestreckt. Hier kann er in eine Richtung kaum noch ausweichen, das nennt man Singularität." : `Mit Ellbogen ${de(-g2)}° käme die Spitze in derselben Entfernung an, nur andersherum geknickt.`}`,
      set: [["g1", "x2", x1.toFixed(1)], ["g1", "y2", y1.toFixed(1)], ["g2", "x1", x1.toFixed(1)], ["g2", "y1", y1.toFixed(1)],
        ["g2", "x2", x2.toFixed(1)], ["g2", "y2", y2.toFixed(1)], ["ell", "cx", x1.toFixed(1)], ["ell", "cy", y1.toFixed(1)],
        ["tcp", "cx", x2.toFixed(1)], ["tcp", "cy", y2.toFixed(1)]],
    };
  },

  gelenk({ last, arm, eigen }) {
    const m = (last / 1000) * G * (arm / 100) + (eigen / 1000) * G * (arm / 200);
    return {
      out: `Das Gelenk muss ${de(m, 1)} Nm halten, kauf mindestens ${de(m * 2, 1)} Nm`,
      hint: `Gerechnet mit waagerecht ausgestrecktem Arm, das ist die schwerste Stellung. ${de(m * 2, 1)} Nm sind ${de((m * 2) / 0.0981)} kg·cm, so steht es oft auf Servos. Der Faktor 2 ist für Beschleunigen und Wärme.`,
    };
  },

  kwuhr({ stunde }) {
    const b = [["75 m", "3900 bis 4000", 19, 6], ["49 m", "5900 bis 6200", 17, 8], ["41 m", "7200 bis 7450", 17, 8], ["31 m", "9400 bis 9900", 15, 9],
      ["25 m", "11600 bis 12100", 10, 20], ["19 m", "15100 bis 15800", 7, 18], ["16 m", "17480 bis 17900", 8, 16]];
    const h = stunde % 24, auf = b.filter(([, , a, z]) => (a < z ? h >= a && h < z : h >= a || h < z));
    return {
      out: `Um ${h} Uhr: ${auf.map((x) => x[0]).join(", ")}`,
      hint: `Drehe zuerst über ${auf[Math.min(1, auf.length - 1)][1]} kHz. Grobe Ortszeit für Mitteleuropa, im Sommer verschiebt sich der Abend um zwei bis drei Stunden nach hinten.`,
      set: [["jetzt", "transform", `translate(${(70 + h * 12.5).toFixed(1)} 0)`]],
    };
  },

  daempfung({ d }) {
    const D = d, pts = [];
    let max = 0;
    for (let i = 0; i <= 120; i++) {
      const t = i / 6;
      let y;
      if (D < 1) { const w = Math.sqrt(1 - D * D); y = 1 - Math.exp(-D * t) * (Math.cos(w * t) + (D / w) * Math.sin(w * t)); }
      else if (D === 1) y = 1 - Math.exp(-t) * (1 + t);
      else { const w = Math.sqrt(D * D - 1), a = D - w, b = D + w; y = 1 - (b * Math.exp(-a * t) - a * Math.exp(-b * t)) / (b - a); }
      max = Math.max(max, y);
      pts.push(`${(40 + i * 2.75).toFixed(1)} ${(170 - y * 80).toFixed(1)}`);
    }
    const u = Math.max(0, (max - 1) * 100);
    return {
      out: `Dämpfung ${de(D, 2)}: ${u < 0.5 ? "schießt nicht über das Ziel" : `schießt ${de(u)} % über das Ziel`}`,
      hint: D < 0.4 ? "Schwingt lange nach. Zu wenig gedämpft." : D < 0.65 ? "Schnell, aber mit deutlichem Überschwingen." : D <= 0.8 ? "Der übliche Zielwert: schnell und fast ohne Überschwingen."
        : D <= 1.05 ? "Schnellster Weg ganz ohne Überschwingen." : "Kriecht langsam ans Ziel.",
      set: [["kurve", "d", "M" + pts.join("L")]],
    };
  },

  abtasten({ ms }) {
    const T = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 60000][ms], f = (x) => (x >= 1000 ? `${de(x / 1000, x < 10000 ? 1 : 0)} s` : x >= 1 ? `${de(x, x < 10 ? 1 : 0)} ms` : `${de(x * 1000)} µs`);
    return { out: `Alle ${f(T / 20)} bis ${f(T / 10)} messen und rechnen`, hint: `Die Strecke braucht ${f(T)} bis 95 %. Zehn- bis zwanzigmal so oft messen reicht. Viel öfter bringt nur mehr Rauschen in den D-Anteil.` };
  },

  geber({ striche, unter, steigung, spiel }) {
    const n = (striche * 4 * unter) / steigung, um = 1000 / n;
    return {
      out: `${de(n)} Schritte pro mm, also rechnerisch ${de(um, um < 1 ? 2 : 1)} µm`,
      hint: spiel > um * 2 ? `Das Spiel von ${de(spiel)} µm ist viel größer. Genauer als ${de(spiel)} µm wird die Achse beim Richtungswechsel nicht, egal wie fein der Geber ist.`
        : "Das Spiel ist kleiner als zwei Schritte. Hier lohnt sich eher ein feinerer Geber.",
    };
  },

  zylinder({ d, bar }) {
    const F = (bar * 1e5 * Math.PI * Math.pow(d / 1000, 2)) / 4;
    return {
      out: `Drückt mit etwa ${de(F * 0.9)} N, hebt also rund ${de((F * 0.9) / G)} kg`,
      hint: `Ohne Reibung wären es ${de(F)} N, 10 % sind abgezogen. Plane nur ${de(F * 0.6)} N ein, dann bleibt Reserve für Druckschwankungen. Beim Einfahren ist die Kraft etwas kleiner, weil die Stange Fläche wegnimmt.`,
      set: [["kolben", "height", (d * 1.1).toFixed(0)], ["kolben", "y", (70 - d * 0.55).toFixed(0)], ["rohr", "height", (d * 1.1 + 8).toFixed(0)], ["rohr", "y", (66 - d * 0.55).toFixed(0)]],
    };
  },
};
