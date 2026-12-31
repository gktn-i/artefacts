/* ============================================================================
   Dreizehn Zeichnungen, eine je Bereich (Schlüssel = Hub-ID) plus Rechner.
   Farben kommen aus dem Feld: --on (hell), --b2 (dunkler), --b3 (heller).
   Die Bewegung dazu steht in src/scripts/bilder.js.
   ========================================================================== */
function rad(cx, cy, r, n, z) {
  var p = [], i, a, w = Math.PI / n;
  for (i = 0; i < n; i++) {
    a = i * 2 * w;
    [[-.52, r], [-.3, r + z], [.3, r + z], [.52, r]].forEach(function (q) {
      p.push((cx + Math.cos(a + q[0] * w) * q[1]).toFixed(1) + ',' + (cy + Math.sin(a + q[0] * w) * q[1]).toFixed(1));
    });
  }
  return 'M' + p.join('L') + 'Z';
}
function svg(vb, s) { return '<svg class="bild" viewBox="' + vb + '" aria-hidden="true">' + s + '</svg>'; }
var blenden = '';
for (var i = 0; i < 6; i++) blenden += '<g transform="rotate(' + i * 60 + ' 100 74)"><path class="blende" d="M100 14 A60 60 0 0 1 152 44 L112 80 L84 56 Z"/></g>';

export const BILDER = {
  elektronik: svg('0 0 300 200',
    '<g class="s2"><path d="M0 40H60L84 64H112M0 72H46L70 96H112M0 160H72L104 128M300 34H236L208 62H188M300 100H188M300 164H226L196 134M150 0V50M150 200V146"/></g>' +
    '<g class="puls"><path d="M0 40H60L84 64H112"/><path d="M0 72H46L70 96H112"/><path d="M188 62H208L236 34H300"/><path d="M188 100H300"/></g>' +
    '<rect class="f1" x="108" y="48" width="84" height="100" rx="3"/><rect class="f2" x="120" y="60" width="60" height="76" rx="2"/><circle class="f1" cx="130" cy="70" r="4"/>' +
    '<g class="f1"><circle cx="60" cy="40" r="6"/><circle cx="46" cy="72" r="6"/><circle cx="236" cy="34" r="6"/><circle cx="72" cy="160" r="6"/></g>' +
    '<circle class="led" cx="240" cy="100" r="13"/><circle class="f1" cx="240" cy="100" r="6"/>'),
  kueche: svg('0 0 300 140',
    '<g class="pfanne"><path class="f1" d="M196 82H292a7 7 0 0 1 0 14H196z"/><path class="f2" d="M38 72H204L190 112a10 10 0 0 1-10 7H62a10 10 0 0 1-10-7z"/><rect class="f1" x="32" y="66" width="178" height="9" rx="4"/></g>' +
    '<g class="ei"><path class="f1" d="M70 64c0-14 22-10 30-16s26-6 36 2 34 0 34 14z"/><path class="dotter" d="M98 52a18 14 0 0 1 36 0z"/></g>'),
  werkstatt: svg('0 0 200 140',
    '<g class="r1"><path class="f1" d="' + rad(78, 76, 44, 12, 11) + '"/><circle class="f2" cx="78" cy="76" r="26"/><circle class="f1" cx="78" cy="76" r="9"/></g>' +
    '<g class="r2"><path class="f2" d="' + rad(150, 40, 23, 7, 10) + '"/><circle class="f1" cx="150" cy="40" r="8"/></g>'),
  holz: svg('0 0 200 140',
    '<rect class="f3" x="0" y="92" width="200" height="34"/><path class="s2" d="M0 104h70M96 104h104M0 116h40M70 116h130"/>' +
    '<g class="spaene f3"><circle cx="118" cy="88" r="3"/><circle cx="126" cy="84" r="2.4"/><circle cx="110" cy="84" r="2.2"/><circle cx="132" cy="90" r="2"/></g>' +
    '<g class="saege"><path class="f1" d="M10 62 L128 40 V84 L122 78 L116 84 L110 78 L104 84 L98 78 L92 83 L86 76 L80 82 L74 75 L68 80 L62 74 L56 79 L50 73 L44 77 L38 72 L32 75 L26 70 L10 72Z"/><path class="f2" d="M126 32h30c16 0 24 10 24 26s-10 32-26 32h-28zM144 48v26h8c8 0 12-6 12-14s-5-12-12-12z" fill-rule="evenodd"/></g>'),
  robotik: svg('0 0 200 140',
    '<g class="drohne"><path class="s1" d="M46 58 84 74M154 58 116 74"/><path class="f1" d="M76 66h48l10 14-12 16H78L66 80z"/><circle class="f2" cx="100" cy="82" r="8"/><path class="s1" d="M80 96l-8 18M120 96l8 18"/><rect class="f2" x="40" y="48" width="12" height="16" rx="2"/><rect class="f2" x="148" y="48" width="12" height="16" rx="2"/><ellipse class="prop f1" cx="46" cy="45" rx="34" ry="4"/><ellipse class="prop f1" cx="154" cy="45" rx="34" ry="4"/></g><ellipse class="schatten" cx="100" cy="130" rx="44" ry="4"/>'),
  foto: svg('0 0 200 148',
    '<circle class="f2" cx="100" cy="74" r="70"/><circle class="f1" cx="100" cy="74" r="60"/><clipPath id="linse"><circle cx="100" cy="74" r="50"/></clipPath><g clip-path="url(#linse)"><circle class="f2" cx="100" cy="74" r="50"/><g class="blenden">' + blenden + '</g></g><path class="glanz" d="M66 48a42 42 0 0 1 22-14"/>'),
  funk: svg('0 0 200 140',
    '<path class="s1" d="M100 52 74 134M100 52l26 82M84 104h32M91 80h18"/><circle class="f1" cx="100" cy="44" r="10"/>' +
    '<g class="wellen"><path d="M78 62a30 30 0 0 1 0-36M122 26a30 30 0 0 1 0 36"/><path d="M62 74a50 50 0 0 1 0-60M138 14a50 50 0 0 1 0 60"/><path d="M46 86a70 70 0 0 1 0-84M154 2a70 70 0 0 1 0 84"/></g>'),
  draussen: svg('0 0 200 140',
    '<circle class="sonne f1" cx="158" cy="34" r="17"/><path class="s2" d="M0 128h200"/><g class="pflanze"><path class="s1" d="M84 128C84 96 82 74 90 46"/><path class="blatt f2" d="M86 98C58 100 42 86 36 62c30-2 48 12 50 36z"/><path class="blatt f2" d="M85 78c4-28 22-40 48-42 0 28-18 44-48 42z"/><path class="blatt f1" d="M90 50C76 40 74 22 84 6c14 12 18 30 6 44z"/></g>'),
  physik: svg('0 0 200 140',
    '<path class="s1" d="M24 14h152"/><g class="kugel k-l"><path d="M56 14V96"/><circle class="f1" cx="56" cy="106" r="14"/></g><g class="kugel"><path d="M85 14V96"/><circle class="f2" cx="85" cy="106" r="14"/></g><g class="kugel"><path d="M114 14V96"/><circle class="f2" cx="114" cy="106" r="14"/></g><g class="kugel k-r"><path d="M143 14V96"/><circle class="f1" cx="143" cy="106" r="14"/></g>'),
  homelab: svg('0 0 200 140', '<g class="einschub"><rect class="f1" x="34" y="14" width="132" height="32" rx="4"/><circle class="led2" cx="50" cy="30" r="5"/><circle class="led2" cx="66" cy="30" r="5"/><path class="f2" d="M92 25h60v4h-60zM92 32h60v4h-60z"/></g><g class="einschub"><rect class="f3" x="34" y="52" width="132" height="32" rx="4"/><circle class="led2" cx="50" cy="68" r="5"/><circle class="led2" cx="66" cy="68" r="5"/><path class="f2" d="M92 63h60v4h-60zM92 70h60v4h-60z"/></g><g class="einschub"><rect class="f1" x="34" y="90" width="132" height="32" rx="4"/><circle class="led2" cx="50" cy="106" r="5"/><circle class="led2" cx="66" cy="106" r="5"/><path class="f2" d="M92 101h60v4h-60zM92 108h60v4h-60z"/></g>'),
  ki: svg('0 0 200 140', '<path class="f1" d="M34 12h132a14 14 0 0 1 14 14v68a14 14 0 0 1-14 14H88l-30 26v-26H34a14 14 0 0 1-14-14V26a14 14 0 0 1 14-14z"/><rect class="wort f2" x="38" y="34" width="34" height="11" rx="3"/><rect class="wort f2" x="78" y="34" width="22" height="11" rx="3"/><rect class="wort f2" x="106" y="34" width="44" height="11" rx="3"/><rect class="wort f2" x="38" y="54" width="24" height="11" rx="3"/><rect class="wort f2" x="68" y="54" width="40" height="11" rx="3"/><rect class="wort f2" x="114" y="54" width="18" height="11" rx="3"/><rect class="wort f2" x="38" y="74" width="46" height="11" rx="3"/><rect class="wort gelb" x="90" y="74" width="30" height="11" rx="3"/>'),
  rechner: svg('0 0 200 140', '<rect class="f1" x="50" y="8" width="100" height="126" rx="8"/><rect class="f2" x="60" y="18" width="80" height="36" rx="4"/><g class="ziffern"><path class="s3" d="M72 28v16M82 28h10v8h-10v8h10M104 28h10v16h-10M106 36h8"/></g><rect class="taste " x="62" y="66" width="15" height="14" rx="2.5"/><rect class="taste " x="82" y="66" width="15" height="14" rx="2.5"/><rect class="taste " x="102" y="66" width="15" height="14" rx="2.5"/><rect class="taste " x="122" y="66" width="15" height="14" rx="2.5"/><rect class="taste " x="62" y="86" width="15" height="14" rx="2.5"/><rect class="taste " x="82" y="86" width="15" height="14" rx="2.5"/><rect class="taste " x="102" y="86" width="15" height="14" rx="2.5"/><rect class="taste " x="122" y="86" width="15" height="14" rx="2.5"/><rect class="taste " x="62" y="106" width="15" height="14" rx="2.5"/><rect class="taste " x="82" y="106" width="15" height="14" rx="2.5"/><rect class="taste " x="102" y="106" width="15" height="14" rx="2.5"/><rect class="taste tg" x="122" y="106" width="15" height="14" rx="2.5"/>'),
  nachschlagen: svg('0 0 200 140',
    '<g class="karten"><path class="f3" d="M52 20h34l8 12h66v80H52z"/><path class="f2" d="M46 36h58l8 12h54v80H46z"/><path class="f1" d="M40 54h84l8 12h40v74H40z"/></g><path class="s2 zeil" d="M58 88h84M58 104h60"/>')
};

/* Neuer Bereich ohne eigene Zeichnung: Karteikarten. */
export const bild = (id) => BILDER[id] || BILDER.nachschlagen;
