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

  /* ---- Elektronik-Theorie: Schaubilder 300 × 120 ab (44, 30), siehe Seiten ---- */
  thLaden({ r, c, t }) {
    const tau = r * c, x = Math.min(5, t / tau), p = 1 - Math.exp(-t / tau);
    return {
      out: `Nach ${de(t)} ms zu ${de(p * 100, 1)} % geladen`,
      hint: `τ = R × C = ${de(tau, tau < 10 ? 2 : 0)} ms, praktisch voll nach 5 τ = ${de(5 * tau, tau < 10 ? 1 : 0)} ms. Als Tiefpass liegt die Grenzfrequenz bei ${de(1000 / (2 * Math.PI * tau), tau > 10 ? 1 : 0)} Hz.`,
      set: [["punkt", "transform", `translate(${(44 + x * 60).toFixed(1)} ${(150 - (x >= 5 ? 1 : p) * 120).toFixed(1)})`]],
    };
  },

  thPhase({ phi }) {
    const w = (phi * Math.PI) / 180, S = 1150, P = S * Math.cos(w), Q = S * Math.sin(w);
    const pfad = (f) => Array.from({ length: 121 }, (_, i) => `${i ? "L" : "M"}${(20 + i * 2.8).toFixed(1)} ${(100 - f((i / 120) * 4 * Math.PI)).toFixed(1)}`).join("");
    const strom = (a) => 45 * Math.sin(a - w), leistung = (a) => 70 * Math.sin(a) * Math.sin(a - w);
    return {
      out: `P = ${de(P)} W, Q = ${de(Q)} var, S = ${de(S)} VA`,
      hint: `cos φ = ${de(Math.cos(w), 2)}. Bei 230 V fließen immer 5 A durch die Leitung, aber nur ${de(Math.cos(w) * 100)} % davon arbeiten.${phi === 90 ? " Bei 90° pendelt die Energie nur noch hin und her." : ""}`,
      set: [["strom", "d", pfad(strom)], ["leistung", "d", pfad(leistung) + "V100H20Z"]],
    };
  },

  thSchwing({ r, l, c }) {
    const L = l / 1000, C = c / 1e6, w0 = 1 / Math.sqrt(L * C), D = (r / 2) * Math.sqrt(C / L);
    const y = (x) => {
      if (Math.abs(D - 1) < 0.005) return 1 - Math.exp(-x) * (1 + x);
      if (D < 1) { const wd = Math.sqrt(1 - D * D); return 1 - Math.exp(-D * x) * (Math.cos(wd * x) + (D / wd) * Math.sin(wd * x)); }
      const q = Math.sqrt(D * D - 1), a = -D + q, b = -D - q;
      return 1 + (b * Math.exp(a * x) - a * Math.exp(b * x)) / (a - b);
    };
    const d = Array.from({ length: 201 }, (_, i) => `${i ? "L" : "M"}${(44 + i * 1.5).toFixed(1)} ${(170 - y((i / 200) * 25) * 70).toFixed(1)}`).join("");
    const mehr = D < 1 ? Math.exp((-Math.PI * D) / Math.sqrt(1 - D * D)) * 100 : 0;
    return {
      out: `D = ${de(D, 2)}: ${D < 0.98 ? `schwingt, ${de(mehr)} % über das Ziel` : D <= 1.02 ? "gerade kein Überschwingen" : "kriecht ohne Überschwingen"}`,
      hint: `Eigenfrequenz f₀ = ${de(w0 / (2 * Math.PI))} Hz, Güte Q = ${de(1 / (2 * D), 2)}. Für D = 1 bräuchte es R = ${de(2 * Math.sqrt(L / C))} Ω, für D = 0,7 etwa ${de(1.4 * Math.sqrt(L / C))} Ω.`,
      set: [["antwort", "d", d]],
    };
  },

  thOpv({ u, r1, r2 }) {
    const v = 1 + r2 / r1, soll = u * v, kappt = soll > 5;
    const pfad = (f) => Array.from({ length: 151 }, (_, i) => `${i ? "L" : "M"}${(44 + i * 2).toFixed(1)} ${(90 - 12 * f((i / 150) * 4 * Math.PI)).toFixed(1)}`).join("");
    return {
      out: `Verstärkung ${de(v, 1)}, Ausgang ${kappt ? "gekappt bei 5" : de(soll, 2)} V Spitze`,
      hint: kappt ? `Nötig wären ${de(soll, 1)} V, die Versorgung gibt nur 5 V her. Das Signal wird oben und unten abgeschnitten. Kleineres R2 oder größeres R1 nehmen.`
        : `Ein OPV mit 1 MHz GBW schafft diese Verstärkung bis etwa ${de(1000 / v)} kHz. 1 mV Offset am Eingang werden zu ${de(v, 1)} mV am Ausgang.`,
      set: [["ein", "d", pfad((a) => u * Math.sin(a))], ["aus", "d", pfad((a) => Math.max(-5, Math.min(5, soll * Math.sin(a))))]],
    };
  },

  thSchaltverlust({ i, rds, f, t }) {
    const leit = i * i * (rds / 1000) * 1.5, schalt = 0.5 * 24 * i * t * 1e-9 * f * 1000, sum = leit + schalt;
    const b = (p) => Math.max(1, Math.min(240, p * 80)).toFixed(0);
    return {
      out: `${de(leit, 2)} W Leiten + ${de(schalt, 2)} W Schalten = ${de(sum, 2)} W`,
      hint: `Bei 50 K/W im kleinen SMD-Gehäuse wird der MOSFET ${de(sum * 50)} K wärmer als die Luft. ${sum * 50 > 80 ? "Zu heiß: Kühlfläche oder besserer Typ nötig. " : ""}Beide Verluste sind gleich groß bei ${de((f * leit) / schalt)} kHz.`,
      set: [["leit", "width", b(leit)], ["schalt", "width", b(schalt)]],
    };
  },

  thStufen({ bit }) {
    const n = 2 ** bit, N = 480;
    const d = Array.from({ length: N + 1 }, (_, i) => {
      const s = 0.5 + 0.49 * Math.sin((i / N) * 2 * Math.PI);
      return `${i ? "L" : "M"}${(44 + (i * 300) / N).toFixed(1)} ${(150 - ((Math.floor(s * n) + 0.5) / n) * 120).toFixed(1)}`;
    }).join("");
    const lsb = 3300 / n;
    return {
      out: `${de(n)} Stufen, bei 3,3 V je ${de(lsb, lsb < 1 ? 3 : lsb < 100 ? 1 : 0)} mV`,
      hint: `Bestmöglicher Störabstand: 6,02 × ${bit} + 1,76 = ${de(6.02 * bit + 1.76)} dB.${bit > 7 ? " Im Bild ist die Treppe kaum noch zu sehen, rechnen musst du trotzdem mit ihr." : ""}`,
      set: [["treppe", "d", d]],
    };
  },

  thBuck({ ue, ua, i, f }) {
    if (ua >= ue) return { out: "Geht nicht: Der Eingang muss höher sein als der Ausgang", hint: "Für aufwärts nimmt man einen Boost-Wandler, für beides einen Buck-Boost.", set: [["knoten", "d", "M44 100H344"], ["spule", "d", "M44 175H344"]] };
    const D = ua / ue, di = 0.3 * i, L = (ua * (1 - D)) / (di * f * 1000);
    let k = "M44 100", s = "M44 185";
    for (let n = 0; n < 3; n++) {
      const x = 44 + n * 100;
      k += `V40H${(x + D * 100).toFixed(1)}V100H${x + 100}`;
      s += `L${(x + D * 100).toFixed(1)} 155L${x + 100} 185`;
    }
    return {
      out: `Tastgrad ${de(D * 100)} %, Spule ${de(L * 1e6, L < 1e-5 ? 1 : 0)} µH, Sättigungsstrom über ${de(i + di / 2, 2)} A`,
      hint: `Gerechnet mit 30 % Stromwelligkeit (${de(di, 2)} A). Ein Linearregler würde hier ${de((ue - ua) * i, 1)} W verheizen, der Buck bei 90 % Wirkungsgrad ${de(ua * i * (1 / 0.9 - 1), 1)} W.${D < 0.1 ? " Unter 10 % Tastgrad schaffen viele Regler die kurze Einschaltzeit nicht." : ""}`,
      set: [["knoten", "d", k], ["spule", "d", s]],
    };
  },

  thAbtasten({ f, fs }) {
    const pfad = (g) => Array.from({ length: 401 }, (_, i) => `${i ? "L" : "M"}${(20 + i * 0.85).toFixed(1)} ${(80 - 50 * Math.sin(2 * Math.PI * g * (i / 400))).toFixed(1)}`).join("");
    const g = f - fs * Math.round(f / fs);
    let p = "";
    for (let n = 0; n <= fs; n++) p += `M${(16.5 + (n / fs) * 340).toFixed(1)} ${(80 - 50 * Math.sin((2 * Math.PI * f * n) / fs)).toFixed(1)}a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0`;
    const grenz = 2 * f === fs, ok = 2 * f < fs;
    return {
      out: ok ? `${f} Hz werden richtig erkannt` : grenz ? "Genau an der Grenze: Das Ergebnis ist Zufall" : `Der Rechner sieht ${de(Math.abs(g))} Hz statt ${f} Hz`,
      hint: ok ? `Erlaubt ist alles unter ${de(fs / 2, 1)} Hz, der halben Abtastrate.${fs < 5 * f ? " Mit weniger als fünf Punkten je Schwingung sieht die Form trotzdem schlecht aus." : ""}` : `Mit ${fs} Messungen je Sekunde geht es nur bis ${de(fs / 2, 1)} Hz. Das falsche Signal lässt sich danach nicht mehr vom echten unterscheiden.`,
      set: [["signal", "d", pfad(f)], ["alias", "d", ok || grenz ? "M0 0" : pfad(g)], ["proben", "d", p]],
    };
  },

  thEma({ a }) {
    const al = a / 100, N = 150;
    let y = 0.2, d = "", z = 7;
    for (let i = 0; i <= N; i++) {
      z = (z * 1103515245 + 12345) % 2147483648;
      const x = (i < 50 ? 0.2 : 0.8) + (z / 2147483648 - 0.5) * 0.3;
      y = i ? y + al * (x - y) : x;
      d += `${i ? "L" : "M"}${44 + i * 2} ${(150 - y * 120).toFixed(1)}`;
    }
    const tau = -1 / Math.log(1 - al);
    return {
      out: `α = ${de(al, 2)}: Rauschen auf ${de(Math.sqrt(al / (2 - al)) * 100)} %, Reaktion nach ${de(tau, 1)} Werten`,
      hint: `So ruhig wie der Mittelwert aus ${de(2 / al - 1)} Messungen. Nach ${de(tau, 1)} Werten sind 63 % eines Sprungs angekommen, nach ${de(5 * tau)} fast alles.`,
      set: [["glatt", "d", d]],
    };
  },
};
