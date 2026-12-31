/* ============================================================================
   Rechner für Survival, Wetter und Physik.
   Jede Funktion bekommt die Reglerwerte und liefert
     out   Ergebnis in einem Satz
     hint  Einordnung
     set   optional: [[data-r, Attribut, Wert], …] für das Schaubild daneben
   Läuft beim Build (Startwerte stehen im HTML) und im Browser.
   ========================================================================== */
import { STAEHLE } from "./stahl.mjs";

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

  portion({ was, leute }) {
    const z = [
      { n: "Nudeln, trocken", g: 100, b: 70, h: (g) => `Dazu ${de(g / 100, 1)} Liter Wasser mit ${de(g / 10)} g Salz.` },
      { n: "Reis, roh", g: 75, b: 55, h: (g) => `Dazu ${de(g * 1.5)} ml Wasser.` },
      { n: "Kartoffeln, roh", g: 250, b: 175, h: () => "Im Ganzen 20 bis 25 Minuten kochen." },
      { n: "Couscous", g: 75, b: 50, h: (g) => `Mit ${de(g)} ml kochendem Wasser übergießen.` },
      { n: "Bulgur", g: 75, b: 50, h: (g) => `Dazu ${de(g * 2)} ml Wasser.` },
      { n: "Rote Linsen", g: 75, b: 50, h: (g) => `Dazu ${de(g * 2.5)} ml Wasser.` },
      { n: "Fleisch ohne Knochen, roh", g: 180, b: 110, h: () => "Beim Garen gehen 20 bis 30 % Gewicht verloren." },
    ][was];
    return {
      out: `${de(z.g * leute)} g ${z.n}`,
      hint: `Als Hauptgericht. Als Beilage reichen ${de(z.b * leute)} g. ${z.h(z.g * leute)}`,
    };
  },

  cups({ was, cups }) {
    const g = [125, 200, 227, 240, 190, 336][was];
    return { out: `Etwa ${de(g * cups)} g`, hint: `Das sind ${de(cups * 240)} ml oder ${de(cups * 16)} EL. Ein US-Cup fasst 240 ml, gestrichen voll.` };
  },

  garstufe({ stufe, art }) {
    const s = [
      { n: "Rare", ziel: "50 bis 52 °C", raus: 47, innen: "kräftig rot und weich", rx: 126, ry: 34 },
      { n: "Medium rare", ziel: "55 bis 57 °C", raus: 52, innen: "rosa mit rotem Kern", rx: 104, ry: 26 },
      { n: "Medium", ziel: "60 bis 62 °C", raus: 57, innen: "durchgehend rosa", rx: 78, ry: 18 },
      { n: "Medium well", ziel: "65 bis 67 °C", raus: 62, innen: "nur noch in der Mitte rosa", rx: 44, ry: 9 },
      { n: "Well done", ziel: "ab 70 °C", raus: 67, innen: "grau und fest", rx: 0, ry: 0 },
    ][stufe];
    const raus = art === 0 ? s.raus : s.raus - 5;
    return {
      out: `${art === 0 ? "Aus der Pfanne" : "Aus dem Ofen"} bei ${raus} °C`,
      hint: `${s.n}: ${s.innen}. ${art === 0 ? "Beim Ruhen steigt der Kern" : "Beim Anbraten steigt der Kern"} auf ${s.ziel}.`,
      set: [["kern", "rx", s.rx], ["kern", "ry", s.ry]],
    };
  },

  schleifwinkel({ hoehe, winkel }) {
    const h = hoehe * Math.sin((winkel * Math.PI) / 180);
    const muenzen = Math.max(1, Math.round(h / 2.33));
    const art = winkel < 10 ? "Nur für Rasiermesser." : winkel <= 15 ? "Passt für japanische Küchenmesser."
      : winkel <= 20 ? "Passt für westliche Küchenmesser und Taschenmesser." : winkel <= 25 ? "Passt für Outdoormesser." : "Passt für Beil und Machete.";
    return {
      out: `Rücken ${de(h, 1)} mm über den Stein heben`,
      hint: `Das ist etwa die Höhe von ${muenzen} ${muenzen === 1 ? "1-Euro-Münze" : "gestapelten 1-Euro-Münzen"}. ${art}`,
      set: [["klinge", "transform", `rotate(${-winkel} 60 110)`], ["winkel", "d", `M190,110 A130,130 0 0 0 ${(60 + 130 * Math.cos((winkel * Math.PI) / 180)).toFixed(1)},${(110 - 130 * Math.sin((winkel * Math.PI) / 180)).toFixed(1)}`]],
    };
  },

  messerrecht({ art, laenge }) {
    const zonen = " Bei Veranstaltungen, im Fernzug und in Verbotszonen bleibt es trotzdem verboten, außer es ist gut verpackt.";
    const nurGrund = "Mitnehmen nur mit anerkanntem Grund (Arbeit, Jagd, Angeln, Sport) oder in einem verschlossenen Behälter. Besitz ist erlaubt.";
    if (art === 0) {
      return laenge > 12
        ? { out: "Eingeschränkt: Klinge über 12 cm", hint: nurGrund }
        : { out: "Darfst du dabeihaben", hint: `Feststehende Messer sind bis 12 cm frei.${laenge === 12 ? " Bei genau 12 cm lieber nachmessen: Spitze bis Anfang vom Griff." : ""}${zonen}` };
    }
    return [
      null,
      { out: "Darfst du dabeihaben", hint: `Ohne Feststellung ist es kein Einhandmesser. Die Länge spielt keine Rolle.${zonen}` },
      { out: "Darfst du dabeihaben", hint: `Zum Öffnen brauchst du zwei Hände, darum ist es kein Einhandmesser.${zonen}` },
      { out: "Eingeschränkt: Einhandmesser", hint: `${nurGrund} Die Länge spielt keine Rolle.` },
      { out: "Eingeschränkt: gilt als Waffe", hint: "Besitz ab 18 Jahren. Mitnehmen nur mit anerkanntem Grund oder im verschlossenen Behälter, bei Veranstaltungen ist es eine Straftat." },
      { out: "Verboten, schon der Besitz", hint: "Straftat. Ausnahme nur mit berechtigtem Interesse, etwa im Beruf, und nur wenn die Klinge seitlich herausspringt, höchstens 8,5 cm lang und einseitig geschliffen ist." },
      { out: "Verboten, schon der Besitz", hint: "Butterfly-, Fall- und Faustmesser. Es drohen bis zu 3 Jahre Haft oder Geldstrafe." },
    ][art];
  },

  stahlwahl({ scharf, zaeh, rost, schleifen }) {
    if (scharf + zaeh + rost + schleifen === 0) return { out: "Sag, was dir wichtig ist", hint: "Schieb mindestens einen Regler nach rechts." };
    const liste = STAEHLE.map(([name, s, z, r, l]) => ({ name, p: s * scharf + z * zaeh + r * rost + l * schleifen }))
      .sort((a, b) => b.p - a.p);
    const max = 5 * (scharf + zaeh + rost + schleifen);
    return {
      out: liste.slice(0, 3).map((x) => x.name).join(", "),
      hint: `Danach folgen ${liste.slice(3, 6).map((x) => x.name).join(", ")}. Der erste erfüllt ${de((liste[0].p / max) * 100)} % deiner Wünsche. Kein Stahl kann alles zugleich.`,
    };
  },

  /* Blendenstufen ND: Lichtwert der Szene minus Lichtwert der Einstellung */
  ndfilter({ licht, blende, zeit, iso }) {
    const LICHT = [6, 9, 11, 12, 13, 15];
    const N = [1.4, 2, 2.8, 4, 5.6, 8, 11][blende];
    const T = [50, 100, 200][zeit];
    const ISO = [640, 1000, 5000][iso];
    const stufen = Math.round(LICHT[licht] - (Math.log2(N * N * T) - Math.log2(ISO / 100)));
    if (stufen <= -1) return { out: `Kein ND, es fehlen etwa ${-stufen} ${stufen === -1 ? "Blende" : "Blenden"}`, hint: ISO < 5000 ? "Blende öffnen, Licht dazu oder auf ISO 5000 wechseln." : "Blende öffnen oder Licht dazustellen." };
    if (stufen === 0) return { out: "Passt ohne ND", hint: "Feinabstimmung über die Blende." };
    return {
      out: `ND${2 ** stufen}, also ${stufen} ${stufen === 1 ? "Blende" : "Blenden"}`,
      hint: ISO === 5000 && stufen > 3 ? "So viel Licht braucht kein ISO 5000. Geh auf 640 zurück." : stufen > 9 ? "Das schafft kein einzelner Variofilter. Blende schließen oder festen ND dazunehmen." : "Startwert. Danach mit Graukarte oder Zebra genau einstellen.",
    };
  },

  aufnahmezeit({ rate, karte }) {
    const MBIT = [50, 150, 200, 300, 600, 1900, 4200][rate];
    const GB = [64, 128, 256, 512, 1000, 2000][karte];
    const min = (GB * 8000) / MBIT / 60;
    const zeit = min >= 120 ? `${de(min / 60, 1)} Stunden` : `${de(min)} Minuten`;
    return {
      out: `Rund ${zeit}`,
      hint: `Eine Stunde braucht ${de((MBIT * 3600) / 8000)} GB. ${MBIT >= 800 ? "Dafür brauchst du CFexpress." : MBIT >= 600 ? "Dafür brauchst du SD V90 oder CFexpress." : "Eine schnelle SD Karte reicht."} Plane 10 % Reserve ein.`,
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

  /* ---- Holz und Werkstatt ---- */

  schwinden({ breite, punkte, holz }) {
    const s = [0.26, 0.27, 0.33, 0.29, 0.39][holz - 1];
    const mm = (breite * s * punkte) / 100;
    return {
      out: `Das Brett wird ${de(mm, 1)} mm schmaler oder breiter`,
      hint: `Gerechnet mit ${de(s, 2)} % je Prozentpunkt. ${mm < 2 ? "So wenig fängt meist die Verbindung auf." : "Plane mindestens so viel Luft oder Langloch ein."}`,
      set: [["brett", "width", (320 - Math.min(150, (320 * 3 * mm) / breite)).toFixed(0)]],
    };
  },

  regalboden({ material, dicke, laenge, last }) {
    /* E-Modul in N/mm² und Zuschlag fürs Nachgeben unter Dauerlast (Kriechen), Tiefe 280 mm */
    const [e, k] = [[9000, 1.6], [12000, 1.6], [9000, 1.8], [3000, 3], [2500, 3.25]][material - 1];
    const ei = (e * 280 * dicke ** 3) / 12;
    const q = (last * G) / 1000;
    const L = laenge * 10;
    const f = ((5 * q * L ** 4) / (384 * ei)) * k;
    const max = Math.cbrt((384 * ei) / (5 * q * k * 300)) / 10;
    const ok = f <= L / 300;
    return {
      out: `Hängt auf Dauer ${de(f, 1)} mm durch. ${ok ? "Das sieht man nicht." : "Das ist zu viel."}`,
      hint: `Mit dieser Dicke und Last geht es bis etwa ${de(Math.floor(max / 5) * 5)} cm. Eine angeleimte Leiste an der Vorderkante macht den Boden deutlich steifer.`,
      set: [["boden", "d", `M30,60 Q180,${(60 + Math.min(60, f * 6)).toFixed(0)} 330,60`]],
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

  ohm({ u, r }) {
    const i = u / r, p = u * i;
    const strom = i >= 1 ? `${de(i, 2)} A` : `${de(i * 1000, 1)} mA`;
    const watt = p >= 1 ? `${de(p, 1)} W` : `${de(p * 1000)} mW`;
    return {
      out: `${strom} fließen, ${watt} werden Wärme`,
      hint: p <= 0.125 ? "Ein normaler Widerstand mit 1/4 Watt bleibt kühl."
        : p <= 0.25 ? "1/4 Watt reicht gerade so. Für Dauerbetrieb 1/2 Watt nehmen."
        : p <= 1 ? `Ein normaler 1/4-Watt-Widerstand verbrennt hier. Nimm einen mit mindestens ${de(Math.ceil(p * 4) / 2, 1)} Watt.`
        : "Das wird sehr heiß. Hier gehört ein Leistungswiderstand mit Kühlung hin oder ein größerer Wert.",
    };
  },

  pwm({ u, d }) {
    /* fünf Perioden zu je 60, oben y=20 (an), unten y=100 (aus) */
    const an = (60 * d) / 100;
    let w = "M40 100";
    for (let i = 0; i < 5; i++) w += d === 0 ? "h60" : d === 100 ? (i ? "h60" : "V20h60") : `V20h${an.toFixed(1)}V100h${(60 - an).toFixed(1)}`;
    const y = (100 - 0.8 * d).toFixed(1);
    return {
      out: `Im Mittel ${de((u * d) / 100, 1)} V`,
      hint: `Die Last bekommt trotzdem volle ${de(u)} V, nur kürzer. Ein Heizwiderstand macht ${de(d)} % seiner vollen Leistung.`,
      set: [["welle", "d", w], ["mittel", "d", `M40 ${y}h300`]],
    };
  },

  regler({ ein, aus, ma }) {
    if (ein <= aus) return { out: "Dafür brauchst du einen Aufwärtswandler", hint: "Ein Linearregler und ein Abwärtswandler können die Spannung nur senken." };
    const raus = (aus * ma) / 1000, lin = ((ein - aus) * ma) / 1000, buck = raus * (1 / 0.9 - 1);
    const w = (x) => (x >= 1 ? `${de(x, 1)} W` : `${de(x * 1000)} mW`);
    return {
      out: `Linearregler ${w(lin)} Wärme, Schaltregler etwa ${w(buck)}`,
      hint: (lin <= 0.25 ? "Der Linearregler bleibt kühl. Er ist hier die einfachere Wahl."
        : lin <= 1 ? "Der Linearregler wird deutlich warm und braucht Kupferfläche."
        : lin <= 3 ? "Der Linearregler braucht einen Kühlkörper. Besser ist ein Schaltregler."
        : "Zu viel für einen Linearregler. Nimm einen Schaltregler.")
        + (ein - aus < 1.3 ? " Achtung, wenig Luft: Nur ein LDO mit kleinem Spannungsabfall schafft das." : "")
        + " Der Schaltregler ist mit 90 % Wirkungsgrad gerechnet.",
    };
  },

  /* ---- Messen ---- */
  entladen({ u, c, r }) {
    const ohm = { 1: 100, 2: 1000, 3: 4700, 4: 10000 }[r];
    const sek = ohm * c * 1e-6 * Math.log(u);
    const watt = (u * u) / ohm;
    const joule = 0.5 * c * 1e-6 * u * u;
    const zeit = sek < 1 ? "unter 1 Sekunde" : sek < 90 ? `etwa ${de(Math.ceil(sek))} Sekunden` : `etwa ${de(sek / 60, 1)} Minuten`;
    const rat = watt > 20 ? " Viel zu viel für normale Widerstände: größeren Wert nehmen."
      : watt > 1 ? " Dafür einen Leistungswiderstand mit 5 bis 10 W nehmen." : " Ein kleiner Widerstand reicht.";
    return {
      out: `${zeit[0].toUpperCase()}${zeit.slice(1)} bis unter 1 V`,
      hint: `Im ersten Moment ${de(watt, watt < 10 ? 1 : 0)} W am Widerstand, gespeichert sind ${de(joule, joule < 10 ? 2 : 0)} Joule.${rat}`,
    };
  },

  messfehler({ wert, prozent, digits, schritt }) {
    const s = { 1: 0.0001, 2: 0.001, 3: 0.01 }[schritt];
    const f = (wert * prozent) / 100 + digits * s;
    const n = { 1: 4, 2: 3, 3: 2 }[schritt];
    return {
      out: `Der echte Wert liegt zwischen ${de(wert - f, n)} und ${de(wert + f, n)} V`,
      hint: `Abweichung höchstens ±${de(f * 1000, 1)} mV: ${de(wert * prozent * 10, 1)} mV durch die Prozent, ${de(digits * s * 1000, 1)} mV durch die Digits.`,
    };
  },

  /* ---- Mikrocontroller ---- */
  timerpwm({ takt, f, duty }) {
    const stufen = Math.floor((takt * 1e6) / (f * 1e3));
    const bit = Math.min(16, Math.log2(stufen));
    /* Schaubild: drei Perioden zu je 100 px ab x = 60. Zähler läuft von y = 100 auf 30, Ausgang High = 130, Low = 165 */
    const an = duty, y = 100 - duty * 0.7;
    let d = "M60 130";
    for (let i = 0; i < 3; i++) d += `${i ? "V130" : ""}H${60 + i * 100 + an}V165H${160 + i * 100}`;
    return {
      out: `${de(Math.min(stufen, 65536))} Stufen, das sind ${de(bit, 1)} Bit`,
      hint: stufen > 65536 ? "Ein 16-Bit-Zähler läuft vorher über. Vorteiler einschalten, dann bleiben höchstens 16 Bit."
        : bit < 8 ? "Zu grob zum Dimmen: Bei kleinen Werten siehst du die Stufen. Frequenz senken oder schneller takten."
        : bit < 10 ? "Reicht für Motoren und einfache LED. Zum weichen Dimmen lieber 12 Bit."
        : "Fein genug für fast alles, auch für Servos und weiches Dimmen.",
      set: [["schwelle", "d", `M60 ${y.toFixed(1)}H360`], ["ausgang", "d", d]],
    };
  },

  laufzeit({ cap, ia, ms, pause, is }) {
    const t = pause * 60, wach = Math.min(ms / 1000, t);
    const qa = (ia * 1000 * wach) / t, qs = (is * (t - wach)) / t;
    const mittel = qa + qs;
    const tage = (cap * 1000 * 0.8) / mittel / 24;
    const jahre = tage / 365;
    const zeit = tage < 60 ? `${de(tage, tage < 10 ? 1 : 0)} Tage` : jahre < 2 ? `${de(tage / 30.4)} Monate` : jahre > 10 ? "über 10 Jahre" : `${de(jahre, 1)} Jahre`;
    const anteil = qa / mittel;
    return {
      out: `Hält ${jahre > 10 ? "" : "etwa "}${zeit}, im Mittel ${de(mittel, mittel < 100 ? 1 : 0)} µA`,
      hint: (jahre > 10 ? "Ab hier begrenzt das Alter der Zelle, nicht mehr deine Schaltung. "
        : anteil > 0.6 ? "Das Wachsein kostet am meisten: seltener oder kürzer aufwachen. "
        : anteil < 0.4 ? "Der Schlafstrom kostet am meisten: Regler, LED und Sensoren prüfen. "
        : "Wachsein und Schlafen kosten etwa gleich viel. ") + "Gerechnet mit 80 % der Kapazität.",
      set: [["wach", "width", (anteil * 340).toFixed(0)], ["schlaf", "x", (10 + anteil * 340).toFixed(0)], ["schlaf", "width", ((1 - anteil) * 340).toFixed(0)]],
    };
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

  /* ---- Formeln und Umrechnen */
  fmWasser({ liter, von, bis, watt }) {
    if (bis <= von) return { out: "Es ist schon warm genug", hint: "Die Zieltemperatur muss über der Starttemperatur liegen." };
    const kwh = (liter * 4.19 * (bis - von)) / 3600, min = (kwh / (watt / 1000)) * 60;
    return {
      out: `${de(kwh, 2)} kWh, dauert mindestens ${min < 2 ? `${de(min * 60)} Sekunden` : `${de(min)} Minuten`}`,
      hint: `Bei 35 Cent je kWh kostet das ${de(kwh * 35, 1)} Cent. In echt braucht es etwas mehr, weil auch Topf und Luft warm werden.`,
    };
  },

  fmGefaelle({ hoehe, laenge }) {
    const p = (hoehe / laenge) * 100, w = (Math.atan(hoehe / laenge) * 180) / Math.PI;
    return {
      out: `${de(p, 1)} % oder ${de(w, 1)}°`,
      hint: `Die schräge Strecke ist ${de(Math.hypot(hoehe, laenge), 1)} cm lang. Auf jeden Meter geht es ${de(p, 1)} cm hoch.`,
      set: [["keil", "d", `M40 130H340V${(130 - Math.min(110, (hoehe / laenge) * 300)).toFixed(1)}Z`]],
    };
  },

  fmWelle({ nm, n }) {
    const w = (2 * Math.PI * n * nm) / 60;
    return {
      out: `${w < 1000 ? `${de(w)} W` : `${de(w / 1000, 1)} kW`} oder ${de(w / 735.49875, 1)} PS`,
      hint: `Gleiche Leistung mit halber Drehzahl braucht doppeltes Drehmoment, hier ${de(nm * 2)} Nm bei ${de(n / 2)} U/min.`,
    };
  },

  emTemp({ c }) {
    const f = c * 1.8 + 32;
    return {
      out: `${de(c)} °C sind ${de(f)} °F`,
      hint: `Im Kopf: mal 2, plus 30, hier ${de(c * 2 + 30)}. In Kelvin sind es ${de(c + 273.15, 2)} K.`,
      set: [["saeule", "width", ((c + 40) * (300 / 290)).toFixed(1)]],
    };
  },

  emDruck({ bar }) {
    return {
      out: `${de(bar, 1)} bar sind ${de(bar * 14.5038, 1)} psi`,
      hint: `Das sind auch ${de(bar * 100)} kPa oder ${de(bar / 10, 2)} N/mm². Auf jeden Quadratzentimeter drücken rund ${de(bar * 1.01972, 1)} kg.`,
    };
  },

  emPs({ ps }) {
    const kw = ps * 0.73549875;
    return { out: `${de(ps)} PS sind ${de(kw, kw < 10 ? 1 : 0)} kW`, hint: `Im Kopf: drei Viertel nehmen. Das englische hp ist etwas größer: ${de((kw * 1000) / 745.7, 1)} hp.` };
  },

  emAwg({ awg }) {
    const d = 0.127 * Math.pow(92, (36 - awg) / 39), a = (Math.PI * d * d) / 4;
    const norm = [0.05, 0.08, 0.14, 0.25, 0.34, 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35].find((x) => x >= a * 0.98);
    return {
      out: `AWG ${awg} hat ${de(a, a < 1 ? 3 : 1)} mm² und ${de(d, 2)} mm Durchmesser`,
      hint: `Der nächste gängige Querschnitt, der reicht, ist ${de(norm, norm < 1 ? 2 : norm % 1 ? 1 : 0)} mm². Drei Nummern kleiner heißt doppelter Querschnitt.`,
      set: [["draht", "r", (d * 9).toFixed(1)]],
    };
  },

  /* ---- Lokale KI ---- */
  /* Softmax über fünf erfundene Kandidaten; Balken 300 breit */
  kiTemperatur({ t }) {
    const w = ["Sofa", "Dach", "Baum", "Tisch", "Mond"], p0 = [0.45, 0.25, 0.15, 0.1, 0.05];
    const e = p0.map((p) => Math.pow(p, 1 / t)), sum = e.reduce((a, b) => a + b, 0);
    const p = e.map((x) => (x / sum) * 100);
    const zahl = (x) => (x < 1 ? "unter 1" : de(x));
    return {
      out: `„Sofa“ kommt in ${zahl(p[0])} von 100 Fällen, „${w[4]}“ in ${zahl(p[4])}`,
      hint: t < 0.4 ? "Fast immer dieselbe Antwort. Gut für Daten und Code." : t <= 1 ? "Abwechslungsreich, aber vernünftig. Gut zum Schreiben und Chatten." : "Viel Zufall. Gut für verrückte Ideen, bei Fakten gefährlich.",
      set: p.map((x, i) => [`w${i}`, "width", Math.max(2, x * 3.1).toFixed(1)]),
    };
  },

  /* 600 Token je A4-Seite Deutsch, 1.000 Token Platz für Frage und Antwort */
  kiKontext({ seiten, ctx }) {
    const k = [4000, 8000, 16000, 32000, 64000, 256000][ctx], tok = seiten * 600;
    const frei = k - 1000 - tok;
    return {
      out: `${de(tok)} Token Text bei ${de(k)} Token Kontext: ${frei >= 0 ? "passt" : "passt nicht"}`,
      hint: frei >= 0 ? `Mit etwas Platz für die Antwort gehen höchstens ${de(Math.floor((k - 1000) / 600))} Seiten hinein.`
        : `Nur etwa ${de(Math.floor((k - 1000) / 600))} Seiten passen. Der Rest wird abgeschnitten, oft ohne Hinweis.`,
      set: [["voll", "width", Math.min(372, (tok / k) * 372).toFixed(1)]],
    };
  },

  /* Sinuskurve auf 2^bit Stufen gerundet */
  kiQuant({ bit, b }) {
    const n = Math.pow(2, bit) - 1;
    let d = "";
    for (let i = 0; i <= 180; i++) {
      const v = Math.sin((i / 180) * 2 * Math.PI);
      const y = 80 - 62 * ((Math.round(((v + 1) / 2) * n) / n) * 2 - 1);
      d += i ? `H${10 + i * 2}V${y.toFixed(1)}` : `M10 ${y.toFixed(1)}`;
    }
    const gb = (b * bit) / 8;
    return {
      out: `${de(n + 1)} Stufen, Modell etwa ${de(gb, gb < 10 ? 1 : 0)} GB statt ${de(b * 2)} GB`,
      hint: bit <= 2 ? "Zu grob. Die Antworten werden merklich schlechter." : bit === 3 ? "Geht zur Not, wenn 4 Bit nicht passt." : bit <= 5 ? "Der gute Bereich: klein und fast so gut wie das Original." : "Kaum noch vom Original zu unterscheiden, braucht aber mehr Platz.",
      set: [["stufen", "d", d]],
    };
  },

  /* Modell = Parameter × Bit / 8. Verlauf nach Qwen3: 144 KiB je Token bei 8 Mrd., wächst mit der Größe etwa hoch 0,42. Reserve 1 GB */
  kiSpeicher({ b, q, ctx }) {
    const m = (b * [4.8, 8.5, 16][q]) / 8, v = ctx * 1000 * 144 * 1024 * Math.pow(Math.max(b, 4) / 8, 0.42) / 1e9, g = m + v + 1;
    const f = 372 / 64, w1 = Math.min(372, m * f), w2 = Math.min(372 - w1, v * f), w3 = Math.min(372 - w1 - w2, f);
    const karte = [8, 12, 16, 24, 32, 48, 64, 96, 128].find((x) => x >= g);
    return {
      out: `Etwa ${de(g, 1)} GB: Modell ${de(m, 1)}, Verlauf ${de(v, 1)}, Reserve 1`,
      hint: `${karte ? `Dafür brauchst du mindestens ${karte} GB freien Grafikspeicher.` : "Das passt in kein übliches Gerät für zuhause."} Vorsichtig gerechnet: Neuere Modelle brauchen für den Verlauf oft viel weniger.`,
      set: [["m", "width", w1.toFixed(1)], ["v", "x", (4 + w1).toFixed(1)], ["v", "width", w2.toFixed(1)], ["r", "x", (4 + w1 + w2).toFixed(1)], ["r", "width", w3.toFixed(1)]],
    };
  },

  /* Höchsttempo = Bandbreite / gelesene GB je Token, Praxis 50 bis 80 % */
  kiTempo({ hw, b }) {
    const bw = [38, 83, 120, 256, 448, 307, 614, 936, 1792][hw], max = bw / ((b * 4.8) / 8);
    const lo = max * 0.5, hi = max * 0.8, n = (x) => de(x, x < 10 ? 1 : 0), sek = 450 / ((lo + hi) / 2);
    return {
      out: `Etwa ${n(lo)} bis ${n(hi)} Token pro Sekunde`,
      hint: `Eine Antwort mit 300 Wörtern dauert rund ${sek < 90 ? `${de(Math.max(1, sek))} Sekunden` : `${de(sek / 60)} Minuten`}. ${hi < 5 ? "Zäh, nur für Aufgaben im Hintergrund." : hi < 12 ? "Etwa so schnell, wie du liest." : "Schneller, als du lesen kannst."}`,
    };
  },

  kiKosten({ preis, watt, std, leer, abo }) {
    const strom = ((watt * std + leer * 24) / 1000) * 30.4 * 0.35, spart = abo - strom, mon = preis / spart;
    return {
      out: spart <= 0 ? `Lohnt sich nie: ${de(strom, 2)} € Strom im Monat` : preis === 0 ? `Du sparst ${de(spart, 2)} € im Monat` : `Nach ${mon < 24 ? `${de(Math.ceil(mon))} Monaten` : `${de(mon / 12, 1)} Jahren`} bezahlt`,
      hint: `Strom: ${de(strom, 2)} € im Monat.${spart > 0 ? ` Gegenüber dem Abo bleiben ${de(spart, 2)} € übrig.` : " Das ist mehr, als das Abo kostet."}`,
    };
  },

  /* Homelab: 3 MB je Foto, 180 MB je Minute Video, 15 % für Vorschaubilder */
  hlFotos({ p, f, v, j, alt }) {
    const jahr = (p * 12 * (f * 3 + v * 180)) / 1000, gb = (alt + jahr * j) * 1.15;
    const g = (x) => (x >= 1000 ? `${de(x / 1000, 1)} TB` : `${de(x)} GB`);
    const platte = [0.5, 1, 2, 4, 8, 12, 16, 20, 24].find((x) => x * 1000 * 0.8 >= gb);
    return {
      out: `Etwa ${g(gb)} nach ${j === 1 ? "einem Jahr" : `${de(j)} Jahren`}`,
      hint: `Im Jahr kommen ${g(jahr)} dazu. ${platte ? `Passend ist eine Platte ab ${platte < 1 ? "500 GB" : `${de(platte)} TB`}, dann bleibt ein Fünftel frei.` : "Dafür brauchst du mehrere Platten."} Für das Backup dieselbe Größe noch einmal.`,
    };
  },

  /* 1 Mbit/s = 10,8 GB am Tag */
  hlKamera({ n, m, t, a }) {
    const tag = (n * m * 10.8 * a) / 100, gb = tag * t;
    const g = (x) => (x >= 1000 ? `${de(x / 1000, 1)} TB` : `${de(x)} GB`);
    return {
      out: `Etwa ${g(gb)}`,
      hint: `Das sind ${g(tag)} am Tag. Im Netz laufen dauernd ${de(n * m)} Mbit/s, ein normaler Switch schafft 1000.`,
    };
  },

  /* 6 % je Grad, nacheinander gerechnet */
  hlHeizung({ k, g, h, p }) {
    const spart = k * (1 - Math.pow(0.94, g)), preis = h * p, mon = (preis / spart) * 12;
    return {
      out: `Du sparst etwa ${de(spart)} € im Jahr`,
      hint: preis ? `Die Thermostate kosten ${de(preis)} €. Bezahlt sind sie nach etwa ${mon < 24 ? `${de(Math.ceil(mon))} Monaten` : `${de(mon / 12, 1)} Jahren`}.` : "Selbst herunterdrehen kostet nichts.",
    };
  },
};
