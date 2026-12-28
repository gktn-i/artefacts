/* ============================================================================
   HOMELAB · Rechner für Heimnetz, Smart Home, Homeserver und Server-Praxis
   Jeder Rechner ist ein Element mit data-hl="<name>". Eingaben tragen data-k,
   Ergebnis und Erklärung landen in [data-out] und [data-hint]. Ohne JavaScript
   bleibt das im HTML stehende Beispiel sichtbar.
   ========================================================================== */
(function () {
"use strict";
function de(x, d) {
  return x.toLocaleString("de-DE", { maximumFractionDigits: d == null ? 1 : d });
}
function eur(x) {
  return x.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
}
var FEHLT = { out: "Bitte alle Felder ausfüllen.", hint: "" };

var RECHNER = {
  /* Netzadresse, Bereich und Maske aus Adresse und Präfixlänge */
  subnetz: function (n, s) {
    var p = String(s.ip).trim().split("."), pre = n.pre;
    var ok = p.length === 4 && p.every(function (o) { return /^\d{1,3}$/.test(o) && +o <= 255; });
    if (!ok) return { out: "Das ist keine gültige IPv4-Adresse.", hint: "Vier Zahlen von 0 bis 255, mit Punkten getrennt." };
    if (!(pre >= 8 && pre <= 30) || pre % 1) return { out: "Die Größe muss eine ganze Zahl zwischen 8 und 30 sein.", hint: "" };
    var ip = p.reduce(function (a, o) { return a * 256 + +o; }, 0);
    var size = Math.pow(2, 32 - pre), net = Math.floor(ip / size) * size;
    var str = function (x) { return [24, 16, 8, 0].map(function (b) { return Math.floor(x / Math.pow(2, b)) % 256; }).join("."); };
    return {
      out: "Netz " + str(net) + "/" + pre + " mit " + de(size - 2, 0) + " nutzbaren Adressen",
      hint: "Erste Adresse " + str(net + 1) + ", letzte " + str(net + size - 2) + ", Maske " + str(Math.pow(2, 32) - size)
    };
  },
  poe: function (n) {
    if (![n.b, n.k, n.a, n.s].every(isFinite)) return FEHLT;
    var need = n.k * 7 + n.a * 15 + n.s, frei = n.b - need;
    return {
      out: "Bedarf " + de(need) + " W von " + de(n.b) + " W: " + (frei < 0 ? "reicht nicht, es fehlen " + de(-frei) + " W" : frei < n.b * 0.15 ? "sehr knapp" : "passt"),
      hint: "Typische Werte. Für deine Geräte zählt das Datenblatt. Etwa 15 Prozent Reserve einplanen."
    };
  },
  strom: function (n) {
    if (![n.w, n.h, n.p].every(isFinite)) return FEHLT;
    var kwh = n.w * n.h * 365 / 1000, k = kwh * n.p / 100;
    return { out: de(kwh, kwh < 10 ? 1 : 0) + " kWh und " + eur(k) + " im Jahr", hint: "Das sind " + eur(k / 12) + " im Monat." };
  },
  /* Nutzbarer Platz ohne Verwaltungsanteil; Wiederherstellung mit 150 MB/s */
  raid: function (n, s) {
    if (![n.n, n.s].every(isFinite) || n.n % 1 || n.s <= 0) return FEHLT;
    var P = { z1: 1, z2: 2, z3: 3 }, use, aus;
    if (s.t === "mirror") {
      if (n.n < 2 || n.n % 2) return { out: "Spiegel brauchen eine gerade Zahl von Platten.", hint: "" };
      use = n.n / 2 * n.s;
      aus = n.n === 2 ? "1 Platte darf ausfallen." : "Je Paar darf 1 Platte ausfallen. Fallen beide eines Paares aus, ist alles weg.";
    } else {
      var p = P[s.t];
      if (n.n < p + 2) return { out: "Dafür brauchst du mindestens " + (p + 2) + " Platten.", hint: "" };
      use = (n.n - p) * n.s;
      aus = p === 1 ? "1 Platte darf ausfallen." : p + " Platten dürfen gleichzeitig ausfallen.";
    }
    return {
      out: de(use) + " TB nutzbar (" + de(use * 1e12 / Math.pow(2, 40)) + " TiB), davon sinnvoll füllen: " + de(use * 0.8) + " TB",
      hint: aus + " Eine volle Platte neu zu befüllen dauert mindestens etwa " + de(Math.max(1, n.s * 1e6 / 150 / 3600), 0) + " Stunden."
        + (s.t === "z1" && n.s > 8 ? " Bei Platten dieser Größe ist RAIDZ2 oder ein Spiegel die bessere Wahl." : "")
    };
  },
  /* Blei-Akku: 12 V je Block, 85 % Wandler, Entladerate vereinfacht, 8 % Alterung je Jahr */
  usv: function (n) {
    if (![n.w, n.ah, n.n, n.age].every(isFinite) || n.w <= 0) return FEHLT;
    var wh = 12 * n.ah * n.n * Math.max(0.3, 1 - 0.08 * n.age) * 0.85;
    var c = n.w / (12 * n.ah * n.n);
    var f = c > 2 ? 0.4 : c > 1 ? 0.5 : c > 0.5 ? 0.6 : c > 0.2 ? 0.7 : 0.85;
    var min = wh * f / n.w * 60;
    return {
      out: "Etwa " + de(min, 0) + " Minuten",
      hint: (min < 6 ? "Zu knapp zum sicheren Herunterfahren. Größere USV oder weniger Geräte." : min < 15 ? "Reicht zum Herunterfahren." : "Reicht zum Herunterfahren und überbrückt kürzere Ausfälle.")
        + " Grobe Schätzung für Blei-Akkus. Verlässlich ist nur ein Test."
    };
  },
  /* Speicher = Parameter × Bit / 8 + 2 GB Verlauf; Tempo = Bandbreite / Modellgröße */
  ki: function (n) {
    if (![n.b, n.q, n.bw].every(isFinite) || n.b <= 0) return FEHLT;
    var gb = n.b * n.q / 8, tps = n.bw / gb;
    return {
      out: "Etwa " + de(gb + 2) + " GB Speicher, höchstens rund " + de(tps, tps < 10 ? 1 : 0) + " Wort-Teile pro Sekunde",
      hint: (tps < 5 ? "Zäh. Für kurze Aufgaben im Hintergrund in Ordnung, zum Unterhalten nicht." : tps < 12 ? "Etwa Lesetempo." : "Schneller, als du lesen kannst.")
        + " Gilt für normale Modelle, die ganz in diesen Speicher passen. In der Praxis sind es 50 bis 80 Prozent davon."
    };
  }
};

document.querySelectorAll("[data-hl]").forEach(function (el) {
  var fn = RECHNER[el.dataset.hl];
  if (!fn) return;
  var felder = Array.prototype.slice.call(el.querySelectorAll("[data-k]"));
  var out = el.querySelector("[data-out]"), hint = el.querySelector("[data-hint]");
  function run() {
    var n = {}, s = {};
    felder.forEach(function (f) {
      s[f.dataset.k] = f.value;
      n[f.dataset.k] = f.value === "" ? NaN : parseFloat(String(f.value).replace(",", "."));
    });
    var r = fn(n, s);
    if (out) out.textContent = r.out;
    if (hint) { hint.textContent = r.hint; hint.hidden = !r.hint; }
  }
  felder.forEach(function (f) { f.addEventListener("input", run); f.addEventListener("change", run); });
  run();
});
})();
