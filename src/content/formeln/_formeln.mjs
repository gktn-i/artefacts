/* ============================================================================
   Alle Formeln des Handbuchs. Felder und Schreibweise: src/components/Formeln.astro
   und src/lib/formelsatz.mjs. Jedes Zahlenbeispiel ist nachgerechnet.
   ========================================================================== */
const T = "elektronik-theorie.html", R = "regelung-antriebe.html", M = "mechanik.html";

/* ------------------------------------------------------------------- Alltag */
export const FLAECHE = [
  { n: "Rechteck", was: "Wand, Boden, Platte", f: "A = a · b", b: "A=Fläche; a, b=Seiten", z: "4 m × 2,5 m = 10 m²" },
  { n: "Dreieck", was: "Giebel, schräger Zuschnitt", f: "A = {g · h}/{2}", b: "g=Grundseite; h=Höhe im rechten Winkel dazu", z: "8 m × 3 m / 2 = 12 m²" },
  { n: "Kreis", was: "Fläche und Umfang aus dem Durchmesser", f: ["A = {π · d^2}/{4}", "U = π · d"], b: "d=Durchmesser; U=Umfang", z: "d = 10 cm ergibt 78,5 cm² und 31,4 cm Umfang" },
  { n: "Quader", was: "Kiste, Zimmer, Becken", f: "V = a · b · h", b: "V=Volumen", z: "60 × 40 × 30 cm = 72 000 cm³ = 72 Liter" },
  { n: "Zylinder", was: "Topf, Rohr, Fass", f: "V = {π · d^2}/{4} · h", b: "h=Höhe oder Länge", z: "d = 20 cm, h = 12 cm: 3770 cm³ = 3,8 Liter" },
  { n: "Gewicht", was: "Was wiegt ein Teil?", f: "m = V · ρ", b: "m=Masse in g; V=Volumen in cm³; ρ=Dichte in g/cm³", z: "Stahlplatte 100 × 50 × 10 mm: 50 cm³ × 7,85 = 393 g. Alu 2,70, PLA 1,24, Fichte etwa 0,45" },
];
export const WINKEL = [
  { n: "Diagonale (Pythagoras)", was: "Ist der Rahmen im rechten Winkel? Wie lang ist die Strebe?", f: "c = √(a^2 + b^2)", b: "a, b=Seiten am rechten Winkel; c=lange Seite gegenüber", z: "60 cm und 80 cm: c = 100 cm. Misst du etwas anderes, ist die Ecke schief" },
  { n: "Winkel aus zwei Längen", was: "Schräge anreißen, Gehrung", f: "α = arctan({h}/{l})", b: "h=Höhe; l=waagrechte Länge; α=Winkel in Grad", z: "30 cm hoch auf 100 cm: 16,7°" },
  { n: "Neigung in Prozent", was: "Rampe, Straße, Abfluss", f: "s = {h}/{l} · 100 %", b: "s=Steigung", z: "2 cm auf 1 m sind 2 %. 100 % sind 45°, nicht senkrecht" },
];
export const ALLTAG = [
  { n: "Stromkosten", was: "Was kostet ein Gerät?", f: "K = P · t · p", b: "P=Leistung in kW; t=Stunden; p=Preis je kWh", z: "2 kW Heizlüfter, 3 Stunden, 0,35 €/kWh: 2,10 €" },
  { n: "Mehrwertsteuer", was: "Nettopreis und Steueranteil aus dem Endpreis", f: ["Netto = {Brutto}/{1,19}", "Steuer = Brutto − Netto"], z: "119 € brutto sind 100 € netto. Bei 7 % durch 1,07 teilen" },
  { n: "Prozentuale Änderung", was: "Um wie viel ist es mehr oder weniger geworden?", f: "p = {neu − alt}/{alt} · 100 %", z: "Von 80 € auf 100 €: +25 %. Zurück auf 80 € sind es nur −20 %" },
  { n: "Durchschnittstempo", was: "Wie schnell war ich? Wie lange brauche ich?", f: ["v = {s}/{t}", "t = {s}/{v}"], b: "s=Weg; t=Zeit; v=Tempo", z: "150 km mit 100 km/h dauern 1,5 Stunden. km/h geteilt durch 3,6 ergibt m/s" },
];

/* -------------------------------------------------------------------- Strom */
export const GLEICHSTROM = [
  { n: "Ohmsches Gesetz", was: "Aus zwei Größen die dritte", f: ["U = R · I", "I = {U}/{R}", "R = {U}/{I}"], b: "U=Spannung in V; I=Strom in A; R=Widerstand in Ω", z: "5 V an 250 Ω: 0,02 A = 20 mA", link: ["elektronik-grundlagen.html#grundlagen", "Mit Regler berechnen"] },
  { n: "Leistung", was: "Wie viel Wärme oder Arbeit pro Sekunde", f: ["P = U · I", "P = I^2 · R", "P = {U^2}/{R}"], b: "P=Leistung in W", z: "12 V × 2 A = 24 W" },
  { n: "Energie", was: "Verbrauch über die Zeit", f: "W = P · t", b: "W=Energie in Wh; t=Zeit in h", z: "10 W für 5 Stunden = 50 Wh. 1 Wh = 3600 J" },
  { n: "In Reihe", was: "Widerstände hintereinander", f: "R = R_1 + R_2 + …", z: "100 Ω + 220 Ω = 320 Ω. Immer mehr als der größte einzelne" },
  { n: "Parallel", was: "Widerstände nebeneinander", f: ["R = {R_1 · R_2}/{R_1 + R_2}", "{1}/{R} = {1}/{R_1} + {1}/{R_2} + …"], z: "100 Ω und 100 Ω = 50 Ω. Immer weniger als der kleinste einzelne" },
  { n: "Spannungsteiler", was: "Macht aus viel Spannung weniger, nur für Signale", f: "U_aus = U_ein · {R_2}/{R_1 + R_2}", b: "R_1=oben; R_2=unten nach Masse", z: "5 V mit 1,8 kΩ und 3,3 kΩ: 3,24 V. Stimmt nur, wenn am Ausgang kaum Strom fließt", link: ["elektronik-grundlagen.html#analog", "Mit Regler berechnen"] },
  { n: "Stromteiler", was: "Wie sich Strom auf zwei Wege aufteilt", f: "I_1 = I · {R_2}/{R_1 + R_2}", b: "I_1=Strom durch R₁", z: "1 A auf 10 Ω und 20 Ω: 0,67 A durch die 10 Ω. Der kleinere bekommt mehr" },
  { n: "Innenwiderstand", was: "Wie stark Akku oder Netzteil unter Last einbricht", f: "R_i = {U_0 − U_L}/{I_L}", b: "U_0=Spannung ohne Last; U_L=mit Last; I_L=Laststrom", z: "12,6 V fallen bei 10 A auf 12,0 V: 60 mΩ" },
  { n: "Widerstand einer Leitung", was: "Wie viel im Kabel verloren geht", f: "R = ρ · {l}/{A}", b: "ρ=0,0175 Ω·mm²/m für Kupfer bei 20 °C; l=Länge in m, hin und zurück; A=Querschnitt in mm²", z: "10 m Kabel mit 1,5 mm² sind 20 m Draht: 0,23 Ω. Bei 10 A fehlen 2,3 V", link: ["elektrotechnik.html#querschnitt", "Querschnitt wählen"] },
  { n: "Widerstand bei Wärme", was: "Warmes Kupfer leitet schlechter", f: "R = R_20 · (1 + α · ΔT)", b: "R_20=Wert bei 20 °C; α=0,0039 je K für Kupfer; ΔT=Grad über 20 °C", z: "10 Ω werden bei 70 °C zu 11,95 Ω" },
  { n: "Wirkungsgrad", was: "Wie viel ankommt", f: ["η = {P_ab}/{P_zu}", "P_Verlust = P_zu · (1 − η)"], b: "P_zu=hineingesteckt; P_ab=herausgeholt", z: "90 W von 100 W: 90 %, 10 W werden Wärme" },
];
export const SPEICHER = [
  { n: "Zeitkonstante", was: "Wie schnell lädt ein Kondensator über einen Widerstand", f: ["τ = R · C", "τ = {L}/{R}"], b: "τ=Zeit in s; R=in Ω; C=in F; L=in H; rechts für Spulen", z: "10 kΩ und 100 nF: 1 ms", link: [`${T}#transient`, "Ladekurve mit Regler"] },
  { n: "Laden und Entladen", was: "Spannung nach der Zeit t", f: ["u = U_0 · (1 − e^{−t/τ})", "u = U_0 · e^{−t/τ}"], b: "U_0=volle Spannung; links Laden, rechts Entladen", z: "5 V nach 1 τ: 3,16 V geladen", link: ["messen-fehlersuche.html#entladen", "Kondensator sicher entladen"] },
  { n: "Grenzfrequenz RC", was: "Ab hier dämpft ein RC-Filter spürbar", f: "f_g = {1}/{2 · π · R · C}", b: "f_g=in Hz, dort noch 71 % (−3 dB)", z: "10 kΩ und 100 nF: 159 Hz", link: [`${T}#filter`, "Filter berechnen"] },
  { n: "Schwingkreis", was: "Bei welcher Frequenz L und C schwingen", f: "f_0 = {1}/{2 · π · √(L · C)}", b: "f_0=Resonanz in Hz", z: "10 µH und 100 nF: 159 kHz" },
  { n: "Dämpfung und Güte", was: "Wie schnell das Schwingen in Reihe geschaltet ausklingt", f: ["D = {R}/{2} · √({C}/{L})", "Q = {1}/{2 · D} = {f_0}/{B}"], b: "D=Dämpfungsgrad, ab 1 schwingt nichts mehr über; Q=Güte; B=Bandbreite", z: "10 Ω, 10 µH, 100 nF: D = 0,5 und Q = 1" },
  { n: "Gespeicherte Energie", was: "Wie viel in Kondensator oder Spule steckt", f: ["W = {1}/{2} · C · U^2", "W = {1}/{2} · L · I^2"], b: "W=in J", z: "1000 µF an 12 V: 0,072 J. 400 µF an 325 V: 21 J, das ist lebensgefährlich" },
  { n: "Strom in den Kondensator", was: "Er wehrt sich gegen schnelle Spannungsänderung", f: "i = C · {ΔU}/{Δt}", z: "100 µF, 1 V in 10 ms: 10 mA" },
  { n: "Spannung an der Spule", was: "Sie wehrt sich gegen schnelle Stromänderung", f: "u = L · {ΔI}/{Δt}", z: "1 mH, 1 A in 1 µs abgeschaltet: 1000 V. Darum die Freilaufdiode", link: ["elektronik-grundlagen.html#lasten", "Lasten sicher schalten"] },
  { n: "Kapazität zweier Platten", was: "Woher die Farad kommen", f: ["C = {Q}/{U}", "C = ε_0 · ε_r · {A}/{d}"], b: "Q=Ladung in As; ε_0=8,854 · 10⁻¹² F/m; ε_r=1 für Luft; A=Fläche in m²; d=Abstand in m", z: "1 cm² mit 1 mm Luft: 0,89 pF" },
];
export const WECHSELSTROM = [
  { n: "Effektivwert", was: "Von der Spitze zur üblichen Voltangabe, nur für Sinus", f: "U_eff = {û}/{√2}", b: "û=Spitzenwert", z: "230 V aus der Steckdose haben 325 V Spitze" },
  { n: "Widerstand von C und L", was: "Wie stark sie Wechselstrom bremsen", f: ["X_C = {1}/{2 · π · f · C}", "X_L = 2 · π · f · L"], b: "f=Frequenz in Hz; X=in Ω", z: "Bei 50 Hz: 1 µF hat 3183 Ω, 10 mH haben 3,1 Ω" },
  { n: "Scheinwiderstand", was: "R, L und C in Reihe zusammen", f: ["Z = √(R^2 + (X_L − X_C)^2)", "φ = arctan({X_L − X_C}/{R})"], b: "Z=in Ω; φ=Winkel zwischen Strom und Spannung", z: "R = 3 Ω und X = 4 Ω: Z = 5 Ω, φ = 53°", link: [`${T}#wechselstrom`, "Wechselstrom berechnen"] },
  { n: "Wirk-, Blind- und Scheinleistung", was: "Was der Zähler zählt und was die Leitung tragen muss", f: ["P = U · I · cos φ", "Q = U · I · sin φ", "S = U · I = √(P^2 + Q^2)"], b: "P=wirklich genutzt, in W; Q=pendelt nur, in var; S=belastet die Leitung, in VA", z: "230 V, 2 A, cos φ 0,8: 368 W, 276 var, 460 VA", link: [`${T}#leistung`, "Mit Regler ansehen"] },
  { n: "Drehstrom", was: "Leistung bei drei Phasen", f: "P = √3 · U · I · cos φ", b: "U=zwischen zwei Außenleitern, 400 V; I=je Leiter", z: "16 A und cos φ 1: 11,1 kW", link: [`${T}#drehstrom`, "Stern und Dreieck"] },
  { n: "Transformator", was: "Spannung und Widerstand übersetzen", f: ["{U_1}/{U_2} = {N_1}/{N_2} = ü", "Z_1 = ü^2 · Z_2"], b: "N=Windungen; ü=Übersetzung", z: "ü = 10: 230 V werden 23 V, 8 Ω wirken wie 800 Ω" },
  { n: "Dezibel", was: "Verhältnis als handliche Zahl", f: ["a = 20 · log_10({U_2}/{U_1})", "a = 10 · log_10({P_2}/{P_1})"], b: "a=in dB; mit 20 für Spannung, mit 10 für Leistung", z: "Doppelte Spannung: 6 dB. Doppelte Leistung: 3 dB" },
];

/* --------------------------------------------------------------- Schaltungen */
export const BAUTEILE = [
  { n: "LED-Vorwiderstand", was: "Damit die LED nicht durchbrennt", f: "R = {U − U_F}/{I_F}", b: "U_F=Flussspannung der LED; I_F=gewünschter Strom in A", z: "5 V, rote LED mit 2 V, 10 mA: 300 Ω, nimm 330 Ω", link: ["bauteile-module.html#diode", "Mit Regler berechnen"] },
  { n: "Basiswiderstand", was: "NPN-Transistor sicher durchschalten", f: "R_B = {(U − 0,7 V) · B}/{I_C · ü}", b: "U=am Pin; B=kleinste Verstärkung laut Datenblatt; I_C=Laststrom; ü=Reserve, 3 bis 10", z: "5 V, B = 100, 0,2 A, ü = 5: 430 Ω", link: ["elektronik-grundlagen.html#lasten", "MOSFET oder NPN"] },
  { n: "MOSFET: Wärme im An-Zustand", was: "Verlust, solange er leitet", f: "P = I^2 · R_{DS(on)} · 1,5", b: "R_DS(on)=Einschaltwiderstand in Ω; 1,5=Zuschlag für etwa 100 °C im Chip", z: "10 A und 10 mΩ: 1,5 W" },
  { n: "MOSFET: Wärme beim Schalten", was: "Kommt bei schnellem PWM dazu", f: "P = {1}/{2} · U · I · (t_an + t_aus) · f", b: "t=Schaltzeiten in s; f=PWM-Frequenz in Hz", z: "24 V, 10 A, zweimal 50 ns, 50 kHz: 0,6 W", link: [`${T}#mosfet`, "Mit Regler berechnen"] },
  { n: "Erwärmung", was: "Wie heiß wird ein Bauteil?", f: "ΔT = P · R_th", b: "R_th=Wärmewiderstand in K/W, Übergänge addieren", z: "2 W mit 20 K/W: 40 K wärmer als die Luft", link: ["bauteile-module.html#regler", "Reglerwärme berechnen"] },
  { n: "Abwärtswandler (Buck)", was: "Tastgrad und passende Spule", f: ["D = {U_aus}/{U_ein}", "L = {U_aus · (1 − D)}/{ΔI · f}"], b: "D=Anteil der Einschaltzeit; ΔI=Welligkeit, 20 bis 40 % vom Ausgangsstrom; f=in Hz", z: "12 V auf 5 V, 2 A, ΔI 0,6 A, 500 kHz: D = 42 %, L = 9,7 µH", link: [`${T}#versorgung`, "Mit Regler berechnen"] },
  { n: "Aufwärtswandler (Boost)", was: "Tastgrad", f: "D = 1 − {U_ein}/{U_aus}", z: "5 V auf 12 V: 58 %" },
  { n: "Diode", was: "Warum 0,7 V nur ungefähr stimmt", f: "I = I_S · (e^{U/(n · U_T)} − 1)", b: "I_S=Sperrstrom; n=1 bis 2; U_T=26 mV bei 27 °C", z: "Zehnfacher Strom braucht nur 60 bis 120 mV mehr" },
];
export const VERSTAERKER = [
  { n: "Nicht invertierend", was: "Signal größer machen, gleiche Richtung", f: "v = 1 + {R_2}/{R_1}", b: "v=Verstärkung; R_2=Ausgang zum Minus-Eingang; R_1=Minus-Eingang nach Masse", z: "R₂ = 90 kΩ, R₁ = 10 kΩ: 10-fach. Nie unter 1", link: [`${T}#opv`, "Mit Regler berechnen"] },
  { n: "Invertierend", was: "Verstärken und umdrehen", f: "v = −{R_2}/{R_1}", z: "R₂ = 100 kΩ, R₁ = 10 kΩ: −10. Der Eingang hat dann nur 10 kΩ" },
  { n: "Bandbreite", was: "Bis zu welcher Frequenz die Verstärkung reicht", f: "f_max = {GBW}/{v}", b: "GBW=Wert aus dem Datenblatt in Hz; für v zählt 1 + R₂/R₁, auch beim invertierenden", z: "1 MHz bei Verstärkung 10: 100 kHz" },
  { n: "Große Signale", was: "Wie schnell der Ausgang höchstens steigt", f: "f_max = {SR}/{2 · π · û}", b: "SR=Slew Rate in V/s; û=Spitze am Ausgang in V", z: "0,5 V/µs und 5 V: 16 kHz" },
  { n: "Rauschen eines Widerstands", was: "Untere Grenze bei kleinen Signalen", f: "u = √(4 · k · T · R · B)", b: "k=1,38 · 10⁻²³ J/K; T=in Kelvin; B=Bandbreite in Hz", z: "1 kΩ bei 27 °C: 4 nV je √Hz" },
];
export const DIGITAL = [
  { n: "Schrittweite ADC", was: "Kleinster Unterschied, den der Wandler sieht", f: "LSB = {U_ref}/{2^n}", b: "U_ref=Referenzspannung; n=Bits", z: "3,3 V mit 12 Bit: 0,81 mV", link: [`${T}#wandler`, "Stufen ansehen"] },
  { n: "Echte Auflösung", was: "Was vom ADC nach Abzug des Rauschens bleibt", f: ["SNR = 6,02 · n + 1,76 dB", "ENOB = {SINAD − 1,76}/{6,02}"], b: "SNR=bestenfalls möglich; SINAD=gemessen, im Datenblatt; ENOB=nutzbare Bits", z: "12 Bit schaffen höchstens 74 dB. Gemessene 62 dB sind 10 echte Bits" },
  { n: "Mehr Bits durch Mitteln", was: "Oft messen statt besseren Wandler kaufen", f: "N = 4^b", b: "N=so viele Messungen mitteln; b=gewonnene Bits", z: "16 Messungen bringen 2 Bit, wenn das Signal etwas rauscht" },
  { n: "Abtastrate", was: "Wie oft messen, damit nichts Falsches herauskommt", f: "f_s > 2 · f_max", b: "f_s=Messungen je Sekunde; f_max=höchste Frequenz im Signal", z: "1 kHz braucht über 2000 Messungen je Sekunde, besser 5000 bis 10 000", link: [`${T}#dsp`, "Mit Regler ansehen"] },
  { n: "FFT-Auflösung", was: "Wie fein man Frequenzen trennt", f: "Δf = {f_s}/{N}", b: "N=Zahl der Messwerte", z: "1000 Werte bei 1 kHz: 1 Hz. Feiner nur durch länger messen" },
  { n: "Verlust durch Takten", was: "Warum weniger Spannung so viel spart", f: "P = C · U^2 · f", z: "100 pF, 3,3 V, 10 MHz: 11 mW. Halbe Spannung, ein Viertel Verbrauch" },
  { n: "Takt noch erlaubt?", was: "Passt die Logik zwischen zwei Taktflanken", f: "t_co + t_Logik + t_su + t_skew ≤ T", b: "t_co=Flipflop-Ausgang; t_su=Vorlaufzeit; t_skew=Taktversatz; T=Taktdauer", z: "1 + 6 + 1 + 0,5 = 8,5 ns: höchstens 117 MHz", link: [`${T}#timing`, "Timing erklärt"] },
  { n: "Ab wann ist eine Leiterbahn lang?", was: "Ab hier Impedanz beachten", f: "l = {t_r · v}/{6}", b: "t_r=Anstiegszeit in ns; v=15 bis 20 cm je ns auf FR4", z: "1 ns: schon ab etwa 2,5 cm", link: ["leiterplatte-kicad.html#impedanz", "Impedanz berechnen"] },
  { n: "Prüfbits (Hamming)", was: "Wie viele Bits für Fehlerkorrektur", f: "2^k ≥ n + k + 1", b: "n=Datenbits; k=Prüfbits", z: "8 Datenbits brauchen 4 Prüfbits" },
  { n: "Informationsgehalt", was: "Kürzer geht es ohne Verlust nicht", f: "H = −Σ p · log_2 p", b: "p=Wahrscheinlichkeit je Zeichen; H=Bits je Zeichen", z: "Münzwurf: 1 Bit. Würfel: 2,58 Bit" },
  { n: "Höchste Datenrate", was: "Mehr schafft kein Funkkanal", f: "C = B · log_2(1 + {S}/{N})", b: "B=Bandbreite in Hz; S/N ist Signal zu Rauschen als Zahl", z: "1 MHz und 20 dB (100-fach): 6,7 Mbit/s" },
];

/* ---------------------------------------------------------------- Mechanik */
export const FESTIGKEIT = [
  { n: "Zug und Druck", was: "Hält der Querschnitt?", f: "σ = {F}/{A}", b: "σ=Spannung in N/mm²; F=Kraft in N; A=Querschnitt in mm²", z: "1000 N auf 10 mm²: 100 N/mm²" },
  { n: "Erlaubte Spannung", was: "Mit Sicherheit rechnen", f: "σ_zul = {R_e}/{S}", b: "R_e=Streckgrenze; S=Sicherheit, ruhig 1,5 bis 2, stoßartig 3 bis 4", z: "Stahl S235: 235 / 1,5 = 157 N/mm²", link: [`${M}#festigkeit`, "Festigkeit prüfen"] },
  { n: "Dehnung", was: "Wie viel ein Stab unter Zug länger wird", f: "ΔL = {σ}/{E} · L", b: "E=Stahl 210 000, Alu 70 000 N/mm²", z: "1 m Stahl bei 100 N/mm²: 0,48 mm" },
  { n: "Biegung", was: "Spannung am Rand eines Balkens", f: ["σ = {M}/{W}", "W = {b · h^2}/{6}", "W = {π · d^3}/{32}"], b: "M=Biegemoment in Nmm; W=Widerstandsmoment, Rechteck und Kreis; h=Höhe in Kraftrichtung", z: "100 N an 500 mm, Flachstahl 10 × 20 mm hochkant: 75 N/mm²" },
  { n: "Durchbiegung am freien Ende", was: "Regalbrett, Arm, Halter", f: ["f = {F · L^3}/{3 · E · I}", "I = {b · h^3}/{12}"], b: "I=Flächenträgheitsmoment in mm⁴; L=freie Länge in mm", z: "Derselbe Stab: 3 mm hochkant, 12 mm flach. Doppelte Länge: achtmal so viel", link: [`${M}#balken`, "Balken berechnen"] },
  { n: "Verdrehen", was: "Hält die Welle das Drehmoment?", f: ["τ = {T}/{W_t}", "W_t = {π · d^3}/{16}"], b: "T=Drehmoment in Nmm; d=Durchmesser in mm", z: "10 Nm auf 10 mm Vollwelle: 51 N/mm². Ein Rohr spart Gewicht und ist fast so steif" },
  { n: "Knicken", was: "Wann ein dünner Stab seitlich ausweicht", f: "F = {π^2 · E · I}/{L_k^2}", b: "L_k=Knicklänge, bei zwei Gelenken die ganze Länge", z: "Stahlstab 10 mm rund, 500 mm: 4,1 kN. Davon höchstens ein Drittel nutzen" },
];
export const KRAFT = [
  { n: "Gleichgewicht", was: "Alles steht still, wenn sich Kräfte und Momente aufheben", f: ["ΣF = 0", "ΣM = 0"], z: "20 kg in 1 m Abstand hält 10 kg in 2 m", link: [`${M}#statik`, "Kräfte finden"] },
  { n: "Drehmoment", was: "Kraft mal Hebel", f: "M = F · r", b: "M=in Nm; r=Hebel in m, im rechten Winkel zur Kraft", z: "200 N am 0,3 m langen Schlüssel: 60 Nm" },
  { n: "Reibung", was: "Ab wann etwas rutscht", f: "F_R = µ · F_N", b: "µ=Reibzahl; F_N=Anpresskraft", z: "10 kg mit µ 0,3: 29 N, also 3 kg ziehen. Die Fläche ist egal", link: [`${M}#reibung`, "Reibzahlen"] },
  { n: "Wärmeausdehnung", was: "Warum lange Teile Platz brauchen", f: "ΔL = α · L · ΔT", b: "α=Alu 23, Stahl 12, jeweils · 10⁻⁶ je K", z: "1 m Alu, 50 K wärmer: 1,15 mm" },
  { n: "Pneumatikzylinder", was: "Wie stark er drückt", f: "F = p · {π · d^2}/{4}", b: "p=Druck in N/mm², 1 bar = 0,1; d=Kolben in mm", z: "6 bar, 32 mm: 483 N, nach Reibung 410 bis 460 N", link: [`${R}#fluid`, "Pneumatik und Hydraulik"] },
  { n: "Kernloch fürs Gewinde", was: "Bohrer vor dem Gewindeschneiden", f: "d = D − P", b: "D=Gewinde außen; P=Steigung, beides in mm", z: "M6 mit Steigung 1: 5,0 mm. M8 mit 1,25: 6,8 mm" },
  { n: "Eigenfrequenz", was: "Wann eine Masse auf einer Feder mitschwingt", f: "f = {1}/{2 · π} · √({c}/{m})", b: "c=Federrate in N/m; m=Masse in kg", z: "10 000 N/m und 1 kg: 16 Hz" },
];
export const ANTRIEB = [
  { n: "Leistung an der Welle", was: "Aus Drehmoment und Drehzahl", f: "P = {2 · π · n · M}/{60}", b: "n=Umdrehungen je Minute; M=in Nm; P=in W" , z: "2 Nm bei 3000 U/min: 628 W" },
  { n: "Getriebe", was: "Weniger Drehzahl, mehr Kraft", f: ["i = {z_ab}/{z_an}", "M_ab = M_an · i · η", "n_ab = {n_an}/{i}"], b: "z=Zähnezahl; i=Übersetzung; η=Wirkungsgrad, bei Schnecken oft klein", z: "1 Nm, i = 10, η 0,9: 9 Nm bei einem Zehntel der Drehzahl", link: [`${M}#getriebe`, "Getriebe wählen"] },
  { n: "Vorschub", was: "Wie schnell der Schlitten fährt", f: ["v = n · P", "v = n · z · t"], b: "P=Steigung der Spindel in mm; z=Zähne; t=Riementeilung in mm; v=in mm/min", z: "Spindel 8 mm bei 300 U/min: 2400 mm/min = 40 mm/s" },
  { n: "Schritte je Millimeter", was: "Einstellung für 3D-Drucker und CNC", f: "S = {200 · m}/{w}", b: "200=volle Schritte bei 1,8°; m=Mikroschritt; w=Weg je Umdrehung in mm", z: "Mikroschritt 16, GT2 mit 20 Zähnen (40 mm): 80" },
  { n: "Beschleunigen", was: "Drehmoment, um eine Masse in Schwung zu bringen", f: ["M = J · α", "J = {1}/{2} · m · r^2"], b: "J=Trägheit in kg·m², hier Vollzylinder; α=Drehbeschleunigung in rad/s²; r=Radius in m", z: "1 kg mit 5 cm Radius: J = 0,00125. Mit α = 100: 0,125 Nm" },
  { n: "Trägheit, die der Motor spürt", was: "Hinter Getriebe oder Spindel", f: ["J_M = {J}/{i^2}", "J_M = m · ({P}/{2 · π})^2"], b: "links hinter einem Getriebe, rechts Schlitten an der Spindel; P=Steigung in m", z: "i = 10 macht die Last hundertmal leichter. 10 kg an 5 mm Steigung: 0,0000063 kg·m²", link: [`${R}#auslegung`, "Antrieb auslegen"] },
  { n: "Motorkonstante", was: "Strom macht Drehmoment, Drehzahl macht Gegenspannung", f: ["M = k · I", "U = k · ω"], b: "k=in Nm/A, gleicher Wert in V·s; ω=2 · π · n / 60", z: "k = 0,05: 4 A ergeben 0,2 Nm. Bei 3000 U/min entstehen 15,7 V" },
  { n: "Kraft auf einen Draht", was: "Das Prinzip jedes Motors", f: "F = B · I · l", b: "B=Magnetfeld in Tesla; l=Drahtlänge im Feld in m", z: "1 T, 10 A, 10 cm: 1 N" },
];

/* ---------------------------------------------------------------- Regelung */
export const REGLER = [
  { n: "PID-Regler", was: "Stellwert aus dem Fehler, seiner Summe und seiner Änderung", f: ["u = K_p · (e + {1}/{T_n} · Σe·Δt + T_v · {Δe}/{Δt})", "K_i = {K_p}/{T_n}", "K_d = K_p · T_v"], b: "u=Stellwert; e=Sollwert minus Istwert; T_n=Nachstellzeit; T_v=Vorhaltzeit", z: "K_p = 2, T_n = 4 s, T_v = 1 s: K_i = 0,5 und K_d = 2", link: [`${R}#pid`, "PID ausprobieren"] },
  { n: "Bleibender Fehler", was: "Was ein reiner P-Regler übrig lässt", f: "e = {1}/{1 + K_p · K_S}", b: "K_S=Verstärkung der Strecke; e=Anteil am Sollwert", z: "K_p · K_S = 9: 10 % fehlen. Der I-Anteil macht das zu null" },
  { n: "Geschlossener Kreis", was: "Verhalten von Regler und Strecke zusammen", f: "G_w = {G_0}/{1 + G_0}", b: "G_0=Regler mal Strecke", z: "G₀ = 9: 0,9 vom Sollwert kommen an", link: [`${R}#stabilitaet`, "Wann schwingt es?"] },
];
export const EINSTELLEN = [
  { n: "Strecke ausmessen", was: "Sprung auf den Eingang geben und mitschreiben", f: "K_S = {Δy}/{Δu}", b: "Δy=Änderung am Ausgang; Δu=Änderung am Eingang", z: "10 % mehr Heizung bringen 20 °C: K_S = 2 °C je %", link: [`${R}#modell`, "Strecke messen"] },
  { n: "Gut regelbar?", was: "Lange Verzögerung macht es schwer", f: "V = {T_g}/{T_u}", b: "T_u=Verzugszeit; T_g=Ausgleichszeit", z: "Über 10 leicht, unter 3 schwierig" },
  { n: "Ziegler-Nichols, PID", was: "K_p erhöhen, bis es gleichmäßig schwingt, dann rechnen", f: ["K_p = 0,6 · K_krit", "T_n = 0,5 · T_krit", "T_v = 0,125 · T_krit"], b: "K_krit=Verstärkung beim Schwingen; T_krit=Dauer einer Schwingung", z: "K = 10, T = 4 s: 6, 2 s, 0,5 s. Schnell, schießt aber über" },
  { n: "Lambda, PI", was: "Ruhiger Regler ohne Überschwingen", f: ["K_p = {T}/{K_S · (λ + T_t)}", "T_n = T"], b: "T=Zeitkonstante; T_t=Totzeit; λ=gewünschte Zeit, größer ist ruhiger", z: "T = 60 s, T_t = 10 s, λ = 20 s, K_S = 2: K_p = 1, T_n = 60 s" },
  { n: "Abtastzeit", was: "Wie oft der Regler rechnen soll", f: ["T_a = {T_95}/{10}", "T_a = {T_95}/{20}"], b: "T_95=Zeit bis 95 % vom Endwert; durch 10 reicht, durch 20 ist gut", z: "Heizung mit 200 s: alle 10 bis 20 s", link: [`${R}#digital`, "Regler im Programm"] },
];
export const SCHWINGEN = [
  { n: "Ausregelzeit", was: "Bis nur noch 2 % fehlen", f: "t_a = {4}/{D · ω_0}", b: "D=Dämpfungsgrad; ω_0=Eigenfrequenz in rad/s", z: "D = 0,7, ω₀ = 10: 0,57 s. Bei D = 0,707 schießt es 4,3 % über" },
  { n: "Reserve bis zum Schwingen", was: "Faustregel aus dem Bode-Diagramm", f: "D = {φ_R}/{100°}", b: "φ_R=Phasenreserve in Grad", z: "60° Reserve: D etwa 0,6" },
  { n: "Totzeit kostet Reserve", was: "Häufigster Grund fürs Schwingen", f: "φ = −360° · f · T_t", b: "f=Frequenz in Hz; T_t=Totzeit in s", z: "10 ms bei 10 Hz: −36°. Abtasten zählt wie eine halbe Abtastzeit Totzeit" },
];

/* Biegelinie eines links eingespannten Balkens, 230 Bildpunkte lang: x² · (3L − x), am Ende um hub gesenkt */
export const biegelinie = (hub, y0) => {
  const L = 230;
  let d = "";
  for (let i = 0; i <= 23; i++) {
    const x = (i * L) / 23;
    d += (i ? "L" : "M") + (50 + x) + " " + (y0 + (hub * x * x * (3 * L - x)) / (2 * L * L * L)).toFixed(1);
  }
  return d;
};
