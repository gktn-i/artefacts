/* Seitenwechsel mit View Transitions: Das angetippte Feld auf der Startseite
   wird zum Farbband der nächsten Seite, beim Zurückgehen wieder zum Feld.
   Steht im <head>, weil pagereveal vor dem ersten Bild feuert. Browser ohne
   Unterstützung wechseln einfach ohne Bewegung. */
(function () {
  function datei(u) { return new URL(u, location.href).pathname.split("/").pop() || "index.html"; }
  function tiefe(f) { return f === "index.html" ? 0 : /^(hub-|rechner)/.test(f) ? 1 : 2; }
  function markieren(ziel) {
    document.querySelectorAll(".bereiche a").forEach(function (a) {
      a.style.viewTransitionName = ziel && datei(a.href) === ziel ? "band" : "";
    });
  }
  addEventListener("pageswap", function (e) {
    if (e.viewTransition && e.activation && e.activation.entry) markieren(datei(e.activation.entry.url));
  });
  addEventListener("pagereveal", function (e) {
    var a = window.navigation && navigation.activation, von = a && a.from && a.from.url && datei(a.from.url), d = document.documentElement;
    if (!e.viewTransition || !von) return markieren(null);
    markieren(von);
    d.classList.toggle("zurueckweg", tiefe(datei(location.href)) < tiefe(von));
    function fertig() { markieren(null); d.classList.remove("zurueckweg"); }
    e.viewTransition.ready.catch(function () {});
    e.viewTransition.finished.then(fertig, fertig);
  });
})();
