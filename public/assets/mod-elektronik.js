/* ============================================================================
   ELEKTRONIK · Skript für Grundlagen, Bauteile und Messen
   Rechner, Vergleichsmatrizen, Faltabschnitte und Tabellen-Aufbereitung.
   Jeder Baustein prüft zuerst, ob seine Elemente vorkommen.
   ========================================================================== */
/* verdrahtet eine Rechenfunktion an ihre Eingabefelder; fehlt ein Feld, passiert nichts */
function wire(ids,fn){
  const els=ids.map(id=>document.getElementById(id));
  if(els.some(e=>!e))return;
  els.forEach(e=>e.addEventListener("input",fn));
  els.forEach(e=>{if(e.tagName==="SELECT")e.addEventListener("change",fn)});
  fn();
}

/* ---------- RECHNER: LED ---------- */
function calcLED(){
const vs=parseFloat(document.getElementById("led-vs").value);
const vf=parseFloat(document.getElementById("led-vf").value);
const i=parseFloat(document.getElementById("led-i").value)/1000;
const out=document.getElementById("led-out");const note=document.getElementById("led-note");
if(isNaN(vs)||isNaN(vf)||isNaN(i)||i<=0){out.textContent="…";note.textContent="";return}
if(vf>=vs){out.textContent="Versorgung muss höher als LED-Spannung sein";note.textContent="";return}
const r=(vs-vf)/i;
// auf den nächsthöheren E12-Wert AUFrunden (kleinerer Widerstand hieße mehr Strom als geplant)
const e12=[10,12,15,18,22,27,33,39,47,56,68,82];
let best=null;
outer:for(let dec=0;dec<7;dec++){for(const e of e12){const v=e*Math.pow(10,dec);if(v>=r-1e-9){best=v;break outer}}}
if(best===null)best=82e6;
// Leistung mit dem realen Strom durch den gewählten Normwert (etwas kleiner als der Wunschstrom)
const iReal=(vs-vf)/best;
const mw=(vs-vf)*iReal*1000;
const ptxt=mw<=125?"ein 1/4-W-Widerstand (250 mW) reicht locker (unter halber Last)":mw<=250?"ein 1/4-W-Widerstand (250 mW) reicht, ist aber schon über die Hälfte ausgelastet — bei Dauerbetrieb 1/2 W nehmen":"über 250 mW — mindestens einen 1/2-W-Widerstand nehmen";
out.textContent=`R ≈ ${r.toFixed(0)} Ω  →  Normwert ${best} Ω (aufgerundet)`;
note.textContent=`Realer Strom durch ${best} Ω: ${(iReal*1000).toFixed(1)} mA · Verlustleistung am Widerstand: ${mw.toFixed(0)} mW: ${ptxt}.`;
}
wire(["led-vs","led-vf","led-i"],calcLED);

/* ---------- RECHNER: OHM ---------- */
function calcOhm(){
const u=parseFloat(document.getElementById("ohm-u").value);
const i=parseFloat(document.getElementById("ohm-i").value);
const r=parseFloat(document.getElementById("ohm-r").value);
const out=document.getElementById("ohm-out");
const has=[!isNaN(u),!isNaN(i),!isNaN(r)].filter(Boolean).length;
if(has<2){out.textContent="Bitte zwei Werte eingeben";return}
let U=u,I=i,R=r;
if(has===3){
if(Math.abs(u-i*r)>Math.max(0.005,Math.abs(u)*0.01)){out.textContent=`Die drei Werte passen nicht zusammen: zu I und R gehört U = ${(i*r).toFixed(3)} V. Ein Feld leeren, dann rechne ich es aus.`;return}
}else if(isNaN(u)){U=I*R}
else if(isNaN(i)){if(R===0){out.textContent="R = 0 Ω wäre ein Kurzschluss. Der Strom ist dann nicht begrenzt.";return}I=U/R}
else{if(I===0){out.textContent="Bei I = 0 A fließt nichts. R lässt sich so nicht bestimmen.";return}R=U/I}
const P=U*I;
out.innerHTML=`U = ${U.toFixed(3)} V &nbsp;·&nbsp; I = ${I.toFixed(4)} A (${(I*1000).toFixed(1)} mA) &nbsp;·&nbsp; R = ${R.toFixed(1)} Ω &nbsp;·&nbsp; P = ${P.toFixed(3)} W`;
}
wire(["ohm-u","ohm-i","ohm-r"],calcOhm);

/* ---------- RECHNER: FARBCODE ---------- */
const colors=[
{n:"Schwarz",v:0,hex:"#000000",mult:1,tol:null},
{n:"Braun",v:1,hex:"#5a3210",mult:10,tol:"±1%"},
{n:"Rot",v:2,hex:"#c0392b",mult:100,tol:"±2%"},
{n:"Orange",v:3,hex:"#e67e22",mult:1000,tol:null},
{n:"Gelb",v:4,hex:"#f1c40f",mult:10000,tol:null},
{n:"Grün",v:5,hex:"#27ae60",mult:100000,tol:"±0,5%"},
{n:"Blau",v:6,hex:"#2980b9",mult:1000000,tol:"±0,25%"},
{n:"Violett",v:7,hex:"#8e44ad",mult:10000000,tol:"±0,1%"},
{n:"Grau",v:8,hex:"#7f8c8d",mult:100000000,tol:"±0,05%"},
{n:"Weiß",v:9,hex:"#ecf0f1",mult:1000000000,tol:null},
{n:"Gold",v:null,hex:"#c9a227",mult:0.1,tol:"±5%"},
{n:"Silber",v:null,hex:"#bdc3c7",mult:0.01,tol:"±10%"},
];
function fillSel(id,type){
const s=document.getElementById(id);s.innerHTML="";
colors.forEach((c,idx)=>{
if(type==="digit"&&c.v===null)return;
if(type==="mult"&&c.mult===null)return;
if(type==="tol"&&c.tol===null)return;
const o=document.createElement("option");o.value=idx;o.textContent=c.n;s.appendChild(o);
});
}
if(document.getElementById("b1")){
fillSel("b1","digit");fillSel("b2","digit");fillSel("b3","mult");fillSel("b4","tol");
document.getElementById("b1").value=1;document.getElementById("b2").value=0;document.getElementById("b3").value=2;document.getElementById("b4").value=10;
}
function calcBand(){
const c1=colors[document.getElementById("b1").value];
const c2=colors[document.getElementById("b2").value];
const c3=colors[document.getElementById("b3").value];
const c4=colors[document.getElementById("b4").value];
document.getElementById("cb1").style.background=c1.hex;
document.getElementById("cb2").style.background=c2.hex;
document.getElementById("cb3").style.background=c3.hex;
document.getElementById("cb4").style.background=c4.hex;
const nice=x=>String(parseFloat(x.toPrecision(6)));
let val=(c1.v*10+c2.v)*c3.mult;
let disp;
if(val>=1e9)disp=nice(val/1e9)+" GΩ";
else if(val>=1e6)disp=nice(val/1e6)+" MΩ";
else if(val>=1e3)disp=nice(val/1e3)+" kΩ";
else disp=nice(val)+" Ω";
document.getElementById("band-out").textContent=`${disp}  ${c4.tol}`;
}
wire(["b1","b2","b3","b4"],calcBand);

/* ---------- RECHNER: SPANNUNGSTEILER ---------- */
function calcVT(){
const vin=parseFloat(document.getElementById("vt-in").value);
const r1=parseFloat(document.getElementById("vt-r1").value);
const r2=parseFloat(document.getElementById("vt-r2").value);
const out=document.getElementById("vt-out");
if(isNaN(vin)||isNaN(r1)||isNaN(r2)||(r1+r2)<=0){out.textContent="…";return}
const vout=vin*r2/(r1+r2);
out.textContent=`Ausgang ≈ ${vout.toFixed(3)} V`;
}
wire(["vt-in","vt-r1","vt-r2"],calcVT);

/* ---------- RECHNER: gemeinsame Helfer ---------- */
const E12=[10,12,15,18,22,27,33,39,47,56,68,82];
/* naechster Normwert der E12-Reihe, wahlweise auf- oder abgerundet */
function e12near(r,up){
  if(!(r>0))return null;
  let lo=null,hi=null;
  for(let dec=-2;dec<9;dec++){for(const e of E12){const v=e*Math.pow(10,dec);
    if(v<=r+1e-12)lo=v; if(hi===null&&v>=r-1e-12)hi=v;}}
  return up?(hi===null?lo:hi):(lo===null?hi:lo);
}
function fmtR(v){
  if(v===null||!isFinite(v))return"?";
  const nice=x=>String(parseFloat(x.toPrecision(4)));
  if(v>=1e6)return nice(v/1e6)+" MΩ";
  if(v>=1e3)return nice(v/1e3)+" kΩ";
  return nice(v)+" Ω";
}
/* ---------- SPANNUNGSTEILER: Hinweis zur Belastbarkeit ---------- */
function noteVT(){
  const n=document.getElementById("vt-note");if(!n)return;
  const vin=parseFloat(document.getElementById("vt-in").value);
  const r1=parseFloat(document.getElementById("vt-r1").value);
  const r2=parseFloat(document.getElementById("vt-r2").value);
  if(isNaN(vin)||isNaN(r1)||isNaN(r2)||(r1+r2)<=0){n.textContent="";return}
  const i=vin/(r1+r2), p=vin*i;
  n.textContent=`Querstrom durch den Teiler: ${(i*1000).toFixed(2)} mA · Verlustleistung gesamt ${(p*1000).toFixed(1)} mW. `
    +`Damit der Ausgang stabil bleibt, muss der angeschlossene Verbraucher mindestens ${fmtR(r2*10)} haben (Zehnfaches von R2). `
    +`sonst bricht die Spannung unter Last ein.`;
}
wire(["vt-in","vt-r1","vt-r2"],noteVT);

/* ---------- RECHNER: RC-GLIED ---------- */
function calcRC(){
  const out=document.getElementById("rc-out"),note=document.getElementById("rc-note");
  const r=parseFloat(document.getElementById("rc-r").value);
  const c=parseFloat(document.getElementById("rc-c").value)*parseFloat(document.getElementById("rc-cu").value);
  if(!(r>0)||!(c>0)){out.textContent="…";note.textContent="";return}
  const tau=r*c, fg=1/(2*Math.PI*r*c);
  const t=s=>s>=1?s.toFixed(2)+" s":s>=1e-3?(s*1e3).toFixed(2)+" ms":(s*1e6).toFixed(1)+" µs";
  const f=x=>x>=1e6?(x/1e6).toFixed(2)+" MHz":x>=1e3?(x/1e3).toFixed(2)+" kHz":x.toFixed(2)+" Hz";
  out.textContent=`τ = ${t(tau)}  ·  Grenzfrequenz f_g = ${f(fg)}`;
  note.textContent=`Nach 1 τ ist der Kondensator auf 63 % geladen, nach 5 τ (${t(tau*5)}) praktisch voll. `
    +`Als Tiefpass bleibt bei ${f(fg)} noch 70 % übrig, darüber sinkt es um Faktor 10 je Faktor 10 Frequenz. `
    +`Als Entprellung sind 20 bis 50 ms üblich.`;
}
wire(["rc-r","rc-c","rc-cu"],calcRC);

/* ---------- RECHNER: VERLUSTLEISTUNG ---------- */
function calcPW(){
  const out=document.getElementById("pw-out"),note=document.getElementById("pw-note");
  const uin=parseFloat(document.getElementById("pw-uin").value);
  const uout=parseFloat(document.getElementById("pw-uout").value);
  const i=parseFloat(document.getElementById("pw-i").value)/1000;
  if(isNaN(uin)||isNaN(uout)||isNaN(i)){out.textContent="…";note.textContent="";return}
  const du=uin-uout;
  if(du<0){out.textContent="Die Spannung dahinter kann nicht größer sein als davor";note.textContent="";return}
  const p=du*i;
  out.textContent=`Spannungsabfall ${du.toFixed(2)} V × ${(i*1000).toFixed(0)} mA  →  ${p<1?(p*1000).toFixed(0)+" mW":p.toFixed(2)+" W"} Wärme`;
  const wirk=uin>0?(uout/uin*100):0;
  let rat;
  if(p<=0.25)rat="Unkritisch. Ein kleines Gehäuse ohne Kühlkörper reicht.";
  else if(p<=1)rat="Wird deutlich warm. Kühlfläche vorsehen oder auf ein größeres Gehäuse gehen.";
  else if(p<=3)rat="Kühlkörper nötig. Ohne Kühlung schaltet ein Linearregler thermisch ab.";
  else rat="Zu viel für einen Linearregler. Hier gehört ein Schaltregler hin.";
  note.textContent=`Wirkungsgrad bei einem Linearregler: ${wirk.toFixed(0)} %. ${rat} `
    +`Faustregel: Bauteile nur bis zur halben Datenblatt-Angabe belasten (siehe Bauteile & Module, Datenblatt lesen).`;
}
wire(["pw-uin","pw-uout","pw-i"],calcPW);

/* ---------- RECHNER: WIDERSTAENDE KOMBINIEREN ---------- */
function calcRR(){
  const out=document.getElementById("rr-out");
  const a=parseFloat(document.getElementById("rr-1").value);
  const b=parseFloat(document.getElementById("rr-2").value);
  if(!(a>0)||!(b>0)){out.textContent="…";return}
  out.textContent=`Reihe: ${fmtR(a+b)}   ·   Parallel: ${fmtR(a*b/(a+b))}`;
}
wire(["rr-1","rr-2"],calcRR);

/* ---------- RECHNER: BASISWIDERSTAND ---------- */
function calcTB(){
  const out=document.getElementById("tb-out"),note=document.getElementById("tb-note");
  const u=parseFloat(document.getElementById("tb-u").value);
  const il=parseFloat(document.getElementById("tb-i").value)/1000;
  const h=parseFloat(document.getElementById("tb-h").value);
  if(!(u>0.7)||!(il>0)||!(h>0)){out.textContent=u<=0.7?"Pin-Spannung muss über 0,7 V liegen":"…";note.textContent="";return}
  const ib=il/h, r=(u-0.7)/ib, norm=e12near(r,false);
  out.textContent=`Basisstrom ${(ib*1000).toFixed(2)} mA  →  R_B ≈ ${fmtR(r)}  →  Normwert ${fmtR(norm)}`;
  const ibReal=(u-0.7)/norm;
  note.textContent=`Hier wird auf den nächstkleineren Normwert abgerundet, damit der Basisstrom eher zu groß als zu klein ist. `
    +`nur ein voll durchgeschalteter Transistor bleibt kühl. Realer Basisstrom: ${(ibReal*1000).toFixed(2)} mA, `
    +`Belastung des steuernden Pins ebenfalls ${(ibReal*1000).toFixed(2)} mA (Mikrocontroller-Pins vertragen typisch 20 bis 40 mA, manche weniger). `
    +`Bei einem MOSFET entfällt diese Rechnung: dort genügen 100 bis 220 Ω in die Gate-Leitung und 10 bis 100 kΩ vom Gate nach Masse.`;
}
wire(["tb-u","tb-i","tb-h"],calcTB);

/* ---------- VERGLEICHSMATRIZEN ---------- */
function rateColor(v){if(v<=3)return"var(--rate-bad)";if(v<=6)return"var(--rate-mid)";return"var(--rate-good)";}
function renderRating(containerId,headers,rows){
let h="<div class='tbl-wrap'><table style='min-width:700px'><thead><tr>";
headers.forEach((hd,i)=>h+=`<th style='${i===0?"":"min-width:88px"}'>${hd}</th>`);
h+="</tr></thead><tbody>";
rows.forEach(r=>{
h+=`<tr><td><b>${r.name}</b></td>`;
r.vals.forEach(v=>{
h+=`<td><div class='rate'><div class='rate-bar'><div class='rate-fill' style='width:${v*10}%;background:${rateColor(v)}'></div></div><span class='rate-num'>${v}</span></div></td>`;
});
h+="</tr>";
});
h+="</tbody></table></div>";
const box=document.getElementById(containerId);if(box)box.innerHTML=h;
}
renderRating("motor-rating",
["Typ","Präzision","Kraft","Tempo","Einfachheit","Langlebig","Günstig"],
[
{name:"Gleichstrommotor",vals:[2,4,8,9,5,9]},
{name:"Getriebemotor",vals:[3,9,3,9,6,7]},
{name:"Servo",vals:[7,6,5,8,6,7]},
{name:"Schrittmotor",vals:[10,7,5,5,9,6]},
{name:"BLDC",vals:[5,8,10,3,10,4]},
]);
renderRating("display-rating",
["Typ","Schärfe","Farbe","Sparsam","Tempo","Sonnenlicht","Günstig"],
[
{name:"OLED",vals:[9,2,8,8,5,8]},
{name:"TFT",vals:[7,9,4,8,4,8]},
{name:"IPS",vals:[8,10,4,8,5,6]},
{name:"E-Paper",vals:[7,2,10,1,10,4]},
{name:"Zeichen-LCD",vals:[3,1,6,6,6,9]},
]);
renderRating("mcu-rating",
["Board","Leistung","Funk","Einsteiger","Community","Sparsam","Günstig"],
[
{name:"Arduino Uno/Nano",vals:[3,1,10,10,4,7]},
{name:"ESP32",vals:[8,10,7,9,6,8]},
{name:"ESP8266",vals:[5,6,6,7,5,9]},
{name:"Pico 2 (W)",vals:[7,4,8,7,8,9]},
{name:"STM32",vals:[9,1,3,6,7,6]},
]);

(function(){
/* ---------- Faltbare Abschnitte in langen Tabs ---------- */
(function(){
const MIN=5;                       // ab so vielen h2 wird gefaltet
function build(sec){
  if(!sec||sec.dataset.folded)return;
  let TAG="H2", hs=[...sec.querySelectorAll(":scope > h2")].filter(h=>!h.classList.contains("msec-t"));
  if(hs.length<MIN){const h3=[...sec.querySelectorAll(":scope > h3")];if(h3.length>=4){TAG="H3";hs=h3;}}
  if(hs.length<4){sec.dataset.folded="no";return;}
  sec.dataset.folded="yes";
  hs.forEach((h,i)=>{
    const body=document.createElement("div");
    body.className="sec-body"+(i===0?" open":"");
    let n=h.nextSibling;
    while(n&&!(n.nodeType===1&&n.tagName===TAG)){const nx=n.nextSibling;body.appendChild(n);n=nx;}
    h.after(body);
    h.classList.add("fold");if(i===0)h.classList.add("open");
    h.setAttribute("role","button");h.setAttribute("tabindex","0");
    const tog=()=>{h.classList.toggle("open");body.classList.toggle("open");};
    h.addEventListener("click",tog);
    h.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tog();}});
  });
  const bar=document.createElement("div");bar.className="foldbar";
  const btn=document.createElement("button");btn.type="button";btn.textContent="Alle aufklappen";
  btn.onclick=()=>{
    const allOpen=hs.every(h=>h.classList.contains("open"));
    hs.forEach(h=>{h.classList.toggle("open",!allOpen);
      const b=h.nextElementSibling;if(b&&b.classList.contains("sec-body"))b.classList.toggle("open",!allOpen);});
    btn.textContent=allOpen?"Alle aufklappen":"Alle zuklappen";
  };
  bar.appendChild(btn);sec.insertBefore(bar,sec.firstChild);
}
window.__openSection=function(id){
  const el=document.getElementById(id);if(!el)return;
  const h=el.classList&&el.classList.contains("fold")?el:el.closest(".sec-body")?.previousElementSibling;
  if(h&&h.classList.contains("fold")&&!h.classList.contains("open")){
    h.classList.add("open");
    const b=h.nextElementSibling;if(b&&b.classList.contains("sec-body"))b.classList.add("open");
  }
  const box=el.closest(".sec-body");
  if(box&&!box.classList.contains("open")){
    box.classList.add("open");
    const ph=box.previousElementSibling;if(ph&&ph.classList.contains("fold"))ph.classList.add("open");
  }
};
/* nur Abschnitte im Elektronik-Design; Technik-Abschnitte faltet mod-mecha.js */
function run(){document.querySelectorAll(".mx-elektronik .msec,.mx-elektronik.msec,.mx-elektronik.part").forEach(build);}
run();
})();
})();

/* ---------- Tabellen fuer schmale Displays vorbereiten ----------
   Spaltennamen aus dem <thead> an jede Zelle haengen (data-l) und
   ueberwiegend numerische Zellen markieren, damit Messwerte beim
   Ueberfliegen aus der Prosa herausstechen. */
window.__prepTables = function(root){
  (root||document).querySelectorAll("table").forEach(tb=>{
    const th = [...tb.querySelectorAll("thead th")].map(x=>x.textContent.replace(/\s+/g," ").trim());
    tb.querySelectorAll("tbody tr").forEach(tr=>{
      [...tr.children].forEach((td,i)=>{
        if(!td.hasAttribute("colspan") && th[i]) td.setAttribute("data-l", th[i]);
        const t = td.textContent.trim();
        /* kurz, enthaelt eine Ziffer, ist kein Fliesstext */
        if(i>0 && t.length<=26 && /\d/.test(t) && t.split(" ").length<=5) td.classList.add("numcell");
        else td.classList.remove("numcell");
      });
    });
  });
};
window.__prepTables();
