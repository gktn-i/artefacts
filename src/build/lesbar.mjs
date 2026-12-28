/* ============================================================================
   PostCSS: Schrift in den Inhalten nie kleiner als 14 px. Die Modul-Stylesheets
   stammen aus vielen Jahren und haben an hunderten Stellen 11 bis 13 px. Hier
   wird das an einer Stelle angehoben, auch für alles, was neu dazukommt.
   ========================================================================== */
const GROESSE = /(^|\s)(\d+(?:\.\d+)?)px/;

export default function lesbar() {
  return {
    postcssPlugin: "lesbar",
    Declaration(d) {
      if (d.prop !== "font-size" && d.prop !== "font") return;
      const datei = d.source?.input.file || "";
      if (!/src\/(content\/|styles\/kueche\.css)/.test(datei)) return;
      const neu = d.value.replace(GROESSE, (m, vor, px) => (px > 9 && px < 14 ? `${vor}14px` : m));
      if (neu !== d.value) d.value = neu;
    },
  };
}
