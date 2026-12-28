/* Weiche der Themenseite. Läuft direkt nach dem Titel, noch bevor der Inhalt
   da ist: liest den Anker, leitet umgezogene Abschnitte weiter und zeigt sofort
   den richtigen Abschnitt. Alles Weitere macht src/scripts/seite.js.
   Ein Anker kann sein: Abschnitt, alter Name (alias), Überschrift
   (abschnitt--überschrift) oder die ID eines Elements im Abschnitt. */
(function () {
  var S = JSON.parse(document.getElementById("seite").textContent);
  var hat = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var keys = S.abschnitte.map(function (a) { return a[0]; });
  function lies(h) { try { return decodeURIComponent(h); } catch (e) { return h; } }
  function umgezogen(h) {
    var i = h.indexOf("--"), k = i > 0 ? h.slice(0, i) : h;
    if (!h || keys.indexOf(h) >= 0 || keys.indexOf(k) >= 0) return null;
    return hat(S.moved, h) ? S.moved[h] : hat(S.moved, k) ? S.moved[k] + h.slice(i) : null;
  }
  function finde(h) {
    if (hat(S.alias, h)) h = S.alias[h];
    var i = h.indexOf("--"), k = i > 0 ? h.slice(0, i) : h;
    if (i > 0 && hat(S.alias, k)) { h = S.alias[k] + h.slice(i); k = S.alias[k]; }
    if (keys.indexOf(h) >= 0) return { s: h };
    if (keys.indexOf(k) >= 0) return { s: k, kopf: h };
    var el = h && document.getElementById(h), sec = el && el.closest(".msec");
    return sec ? { s: sec.dataset.sec, kopf: h } : { s: keys[0], kopf: null, offen: !!h };
  }
  window.WEICHE = { S: S, finde: function (h) { return finde(lies(h)); }, umgezogen: function (h) { return umgezogen(lies(h)); } };
  var h = location.hash.slice(1), weg = WEICHE.umgezogen(h);
  if (weg) return location.replace(weg);
  var s = WEICHE.finde(h).s;
  document.getElementById("titel").textContent = S.abschnitte[keys.indexOf(s)][1];
  document.write('<style id="vorab">.msec[data-sec="' + s + '"]{display:block}</style>');
})();
