/* ============================================================================
   Alle Quellen des Handbuchs für src/components/Liste.astro.
   k Gruppe · n Name · u Adresse · a Sprache, Kosten oder Stand · t wofür nützlich · s Suchwörter
   Links geprüft im Dezember 2026. Mit „// ungeprüft“ markiert: Seite ließ sich nicht automatisch abrufen.
   ========================================================================== */
const q = (k, n, u, a, t, s) => ({ k, n, u: u || undefined, a, t, s });
const F = "kostenlos";

/* ----------------------------------------------------------------- Webseiten */
export const WEB_GRUPPEN = { lernen: "Lernen", forum: "Fragen stellen", hersteller: "Hersteller", video: "Video", blog: "Blogs" };
export const WEB = [
  q("lernen", "Elektronik-Kompendium", "https://www.elektronik-kompendium.de/", "Deutsch", "Schnell nachlesen: Bauteile, Grundschaltungen, Netzwerk", "grundlagen nachschlagen"),
  q("lernen", "All About Circuits", "https://www.allaboutcircuits.com/textbook/", "Englisch", "Ganzes Lehrbuch: Gleichstrom, Wechselstrom, Halbleiter, Digitaltechnik", "lehrbuch grundlagen"),
  q("lernen", "tec-science", "https://www.tec-science.com/", "Deutsch und Englisch", "Mechanik, Getriebe, Werkstoffe und Wärme mit guten Bildern", "mechanik getriebe"),
  q("lernen", "MIT 6.002", "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/", "Englisch", "Komplette Vorlesung zu Schaltungen mit Aufgaben und Lösungen", "vorlesung kurs video"),
  q("lernen", "nandgame", "https://nandgame.com/", "Englisch", "Spiel: aus einzelnen Gattern einen Rechner bauen", "digitaltechnik logik"),
  q("lernen", "HDLBits", "https://hdlbits.01xz.net/", "Englisch", "Verilog üben, die Seite prüft deine Lösung", "fpga verilog"),
  q("lernen", "DSP Guide", "https://www.dspguide.com/", "Englisch", "Buch über Filter und FFT, verständlich und mit wenig Mathe", "signalverarbeitung"),
  q("lernen", "Kalman-Filter in Python", "https://github.com/rlabbe/Kalman-and-Bayesian-Filters-in-Python", "Englisch", "Sensoren zusammenrechnen, mit Code zum Ausprobieren", "sensorfusion"),
  q("lernen", "Beej's Guide", "https://beej.us/guide/bgnet/", "Englisch", "Netzwerkprogramme in C schreiben", "sockets netzwerk"),
  q("forum", "mikrocontroller.net", "https://www.mikrocontroller.net/", "Deutsch", "Größtes deutsches Forum, dazu viele Artikel. Viel Wissen, manchmal rauer Ton", "avr stm32 forum"),
  q("forum", "Roboternetz", "https://www.roboternetz.de/community/", "Deutsch", "Robotik und Mikrocontroller, freundlich zu Anfängern", "forum robotik"), // ungeprüft
  q("forum", "Electronics Stack Exchange", "https://electronics.stackexchange.com/", "Englisch", "Die meisten Fragen sind schon beantwortet. Gut durchsuchbar", "qa"), // ungeprüft
  q("forum", "r/AskElectronics", "https://www.reddit.com/r/AskElectronics/", "Englisch", "Schnelle Hilfe zu einer konkreten Schaltung", "reddit"), // ungeprüft
  q("forum", "r/PrintedCircuitBoard", "https://www.reddit.com/r/PrintedCircuitBoard/", "Englisch", "Platine vor dem Bestellen prüfen lassen", "reddit layout review"), // ungeprüft
  q("forum", "EEVblog Forum", "https://www.eevblog.com/forum/", "Englisch", "Messgeräte, Reparatur, Netzteile", "oszilloskop reparatur"),
  q("forum", "KiCad Forum", "https://forum.kicad.info/", "Englisch", "Hilfe zum Programm, auch für Anfänger", "platine"),
  q("forum", "Arduino Forum", "https://forum.arduino.cc/", "Englisch, mit deutschem Bereich", "Arduino, Sensoren, Bibliotheken", "einsteiger"),
  q("forum", "TI E2E", "https://e2e.ti.com/", "Englisch", "Ingenieure von Texas Instruments antworten zu ihren Chips. Bei Nordic heißt das <a href=\"https://devzone.nordicsemi.com/\">DevZone</a>", "hersteller support nrf"),
  q("forum", "Open Robotics Discourse", "https://discourse.openrobotics.org/", "Englisch", "Forum zu ROS 2 und Gazebo, früher ROS Discourse", "ros robotik"),
  q("hersteller", "Espressif", "https://docs.espressif.com/", "Englisch", "Alles zum ESP32: Handbuch, Beispiele, Datenblätter", "esp32"),
  q("hersteller", "Raspberry Pi Pico", "https://www.raspberrypi.com/documentation/microcontrollers/", "Englisch", "Datenblatt und Anleitung zu RP2040 und RP2350, sehr gut lesbar", "rp2040 rp2350"),
  q("hersteller", "TI Precision Labs", "https://www.ti.com/video/series/precision-labs.html", "Englisch", "Videokurse zu Verstärkern, Wandlern und Netzteilen", "opv adc"),
  q("hersteller", "TI Circuit Cookbook", "https://www.ti.com/analog-circuit/circuit-cookbook.html", "Englisch", "Fertig gerechnete Schaltungen zum Nachbauen", "schaltung rezepte"),
  q("hersteller", "Analog Dialogue", "https://www.analog.com/en/resources/analog-dialogue.html", "Englisch", "Fachartikel zu Messen und Verstärken", "analog messtechnik"),
  q("hersteller", "Würth Elektronik", "https://www.we-online.com/", "Deutsch und Englisch", "Handbücher zu Spulen, Ferriten und EMV", "drossel emv"),
  q("hersteller", "Mädler", "https://www.maedler.de/", "Deutsch", "Zahnräder, Lager, Kupplungen mit Maßen und Rechenwerten", "normteile antrieb"),
  q("hersteller", "igus", "https://www.igus.de/", "Deutsch", "Kunststofflager, Energieketten, Lebensdauer-Rechner", "gleitlager"),
  q("hersteller", "Heidenhain", "https://www.heidenhain.com/de-de", "Deutsch und Englisch", "Grundlagen zu Drehgebern und Messstäben", "encoder"),
  q("video", "Ben Eater", "https://www.youtube.com/@BenEater", "Englisch", "Baut einen Rechner aus einzelnen Chips. Beste Erklärung für Digitaltechnik", "youtube"), // ungeprüft
  q("video", "Phil's Lab", "https://www.youtube.com/@PhilsLab", "Englisch", "Platinen mit KiCad und STM32, von der Idee bis zum Gerät", "youtube pcb"), // ungeprüft
  q("video", "Andreas Spiess", "https://www.youtube.com/@AndreasSpiess", "Englisch", "ESP32, Sensoren und Funk, wirklich nachgemessen", "youtube esp32 iot"), // ungeprüft
  q("video", "EEVblog", "https://www.youtube.com/@EEVblog", "Englisch", "Messgeräte, Reparaturen, Geräte von innen", "youtube"), // ungeprüft
  q("video", "Brian Douglas", "https://www.youtube.com/@BrianBDouglas", "Englisch", "Regelungstechnik ohne viel Formeln", "youtube pid"), // ungeprüft
  q("video", "Robert Feranec", "https://www.youtube.com/@RobertFeranec", "Englisch", "Layout und Masseführung, Gespräche mit Fachleuten", "youtube emv"), // ungeprüft
  q("video", "GreatScott!", "https://www.youtube.com/@greatscottlab", "Englisch", "Kurze Elektronikprojekte, manchmal etwas vereinfacht", "youtube"), // ungeprüft
  q("blog", "Adafruit Learn", "https://learn.adafruit.com/", "Englisch", "Bebilderte Anleitungen zu Sensoren und Displays mit fertigem Code", "tutorial"),
  q("blog", "SparkFun Tutorials", "https://learn.sparkfun.com/tutorials", "Englisch", "Busse, Löten und Messen einfach erklärt", "tutorial"),
  q("blog", "Interrupt", "https://interrupt.nordicsemi.com/", "Englisch", "Firmware, Fehlersuche, Bootloader. Früher Memfault, jetzt bei Nordic", "firmware debug"),
  q("blog", "Hackaday", "https://hackaday.com/", "Englisch", "Jeden Tag neue Bastelprojekte, gut für Ideen", "projekte"),
];

/* -------------------------------------------------------------------- Bücher */
export const BUCH_GRUPPEN = { einstieg: "Einstieg", elektronik: "Elektronik", digital: "Digital und Code", regelung: "Regelung und Antrieb", mechanik: "Mechanik und Robotik", messen: "Messen und Fehler", kurs: "Kurse" };
export const BUECHER = [
  q("einstieg", "Make: Elektronik", "", "Charles Platt, Deutsch (dpunkt)", "Einstieg mit Versuchen, bei denen auch mal ein Bauteil kaputtgeht", "anfänger make electronics"),
  q("einstieg", "Tabellenbuch Metall", "", "Europa-Lehrmittel, Deutsch", "Gewinde, Passungen, Werkstoffe, Schnittwerte. Das eine Buch für die Werkstatt", "nachschlagen"),
  q("einstieg", "Grundlagen der Elektrotechnik 1 und 2", "", "Manfred Albach, Deutsch (Pearson)", "Gleichstrom, Felder, Wechselstrom, viele Aufgaben. Ähnlich gut: Weißgerber", "studium weißgerber"),
  q("einstieg", "Mathematik für Ingenieure", "", "Lothar Papula, Deutsch (Springer)", "Drei Bände und Formelsammlung, für komplexe Zahlen, Fourier und Differentialgleichungen", "mathe"),
  q("elektronik", "The Art of Electronics", "", "Horowitz, Hill, Englisch (Cambridge)", "Sagt, welche Schaltung man wirklich baut und warum. 3. Auflage nehmen", "schaltung"),
  q("elektronik", "Halbleiter-Schaltungstechnik", "", "Tietze, Schenk, Gamm, Deutsch (Springer)", "Dickes Nachschlagewerk für fast jede analoge Schaltung, nichts für den Anfang", "analog"),
  q("elektronik", "Microelectronic Circuits", "", "Sedra, Smith, Englisch (Oxford)", "Wie Transistoren und Verstärker genau berechnet werden", "transistor studium"),
  q("elektronik", "Electromagnetic Compatibility Engineering", "", "Henry Ott, Englisch (Wiley)", "Störungen vermeiden: Masse, Schirmung, Layout", "emv"),
  q("elektronik", "High-Speed Digital Design", "", "Johnson, Graham, Englisch", "Reflexionen, Abschluss, Rückstrom. Leichter zu lesen: Bogatin, Signal and Power Integrity", "layout impedanz bogatin"),
  q("elektronik", "Switch-Mode Power Supplies", "", "Christophe Basso, Englisch (McGraw-Hill)", "Eigene Schaltnetzteile auslegen", "schaltregler buck"),
  q("digital", "Digitaltechnik", "", "Klaus Fricke, Deutsch (Springer)", "Logik, Schaltwerke, Automaten mit Aufgaben", "logik"),
  q("digital", "Digital Design and Computer Architecture", "", "Harris, Harris, Englisch", "Vom Transistor bis zum Prozessor, auch mit RISC-V. Danach: Patterson, Hennessy", "cpu risc-v patterson"),
  q("digital", "Computer Systems", "", "Bryant, O'Hallaron, Englisch (Pearson)", "Was der Rechner mit deinem Programm macht", "speicher"),
  q("digital", "The C Programming Language", "", "Kernighan, Ritchie, Englisch", "Kurz und genau. Dazu kostenlos: Barr, Embedded C Coding Standard", "c programmieren"),
  q("digital", "Making Embedded Systems", "", "Elecia White, Englisch (O'Reilly)", "Firmware ordentlich aufbauen, egal auf welchem Chip", "firmware"),
  q("digital", "The Definitive Guide to Arm Cortex-M", "", "Joseph Yiu, Englisch", "Interrupts, Fehlerregister, Debug bei ARM", "stm32 nvic"),
  q("digital", "Test Driven Development for Embedded C", "", "James Grenning, Englisch", "Firmware testen, ohne Hardware anzuschließen", "test"),
  q("digital", "Information Theory", "https://www.inference.org.uk/mackay/itila/", "David MacKay, Englisch, PDF kostenlos", "Information, Codierung, Fehlerkorrektur", "entropie"),
  q("regelung", "Feedback Systems", "https://fbswiki.org/", "Åström, Murray, Englisch, kostenlos", "Moderne Regelungstechnik, gut geschrieben", "regler"),
  q("regelung", "Regelungstechnik 1 und 2", "", "Jan Lunze, Deutsch (Springer)", "Das deutsche Standardwerk. Alternative: Föllinger", "föllinger"),
  q("regelung", "Advanced PID Control", "", "Åström, Hägglund, Englisch (ISA)", "Alles zu PID: Einstellen, Filtern, Begrenzen", "pid"),
  q("regelung", "Elektrische Maschinen", "", "Rolf Fischer, Deutsch (Hanser)", "Motoren und Generatoren verstehen", "motor"),
  q("regelung", "Handbook of Modern Sensors", "", "Jacob Fraden, Englisch (Springer)", "Wie Sensoren arbeiten und wie man sie auswertet", "sensor"),
  q("mechanik", "Roloff/Matek Maschinenelemente", "", "Deutsch (Springer)", "Lager, Wellen, Schrauben, Getriebe berechnen. Das Tabellenbuch dazu lohnt am meisten", "lager wellen"),
  q("mechanik", "Technische Mechanik 1 bis 3", "", "Gross, Hauger, Schröder, Wall, Deutsch (Springer)", "Kräfte, Festigkeit, Bewegung, mit Aufgaben", "statik"),
  q("mechanik", "Introduction to Robotics", "", "John Craig, Englisch (Pearson)", "Einstieg in Arme und Gelenke. Gründlicher: Siciliano, Robotics", "kinematik siciliano"),
  q("mechanik", "Probabilistic Robotics", "", "Thrun, Burgard, Fox, Englisch (MIT Press)", "Wie Roboter wissen, wo sie sind", "slam"),
  q("messen", "Debugging", "", "David Agans, Englisch", "Neun Regeln zur Fehlersuche, kurz und für alles brauchbar", "fehlersuche"),
  q("messen", "Troubleshooting Analog Circuits", "", "Bob Pease, Englisch", "Fehler in analogen Schaltungen finden", "fehlersuche"),
  q("messen", "Handbuch der Messtechnik", "", "Jörg Hoffmann, Deutsch (Hanser)", "Messfehler, Kalibrieren, Sensoren", "messabweichung"),
  q("messen", "Understanding Digital Signal Processing", "", "Richard Lyons, Englisch (Pearson)", 'Filter und FFT gut erklärt. Kostenlos geht es mit dem <a href="https://www.dspguide.com/">DSP Guide</a>', "fft"),
  q("kurs", "nand2tetris", "https://www.nand2tetris.org/", "Englisch, kostenlos", "Vom Gatter zum Rechner mit eigenem Betriebssystem", "digitaltechnik"),
  q("kurs", "Underactuated Robotics", "https://underactuated.mit.edu/", "MIT, Englisch, kostenlos", "Vorlesung mit lauffähigem Code zu laufenden und fliegenden Robotern", "regelung robotik"),
  q("kurs", "Learning How to Learn", "", "Coursera, Englisch, kostenlos ansehbar", "Kein Technikkurs. Zeigt, wie man besser lernt", "lernen"),
];

/* -------------------------------------------------------------------- Normen */
export const NORM_GRUPPEN = { strom: "Strom", emv: "EMV", platine: "Platine und Löten", zeichen: "Zeichen und Bauteile", mechanik: "Mechanik", maschine: "Maschinen und Roboter", recht: "EU-Recht und Funk" };
export const NORMEN = [
  q("strom", "DIN VDE 0100-410", "", "Ausgabe 2018-10", "Schutz gegen elektrischen Schlag: Abschaltzeiten, FI, Kleinspannung", "selv pelv"),
  q("strom", "DIN VDE 0100-520", "", "", "Leitungen auswählen und verlegen", "kabel"),
  q("strom", "DIN VDE 0298-4", "", "Ausgabe 2023-06, mit Berichtigung", "Wie viel Strom eine Leitung verträgt, auch gebündelt und warm", "querschnitt"),
  q("strom", "DIN EN 50678 (VDE 0701)", "https://www.dinmedia.de/de/norm/din-en-50678/331987182", "Ausgabe 2021-02", "Elektrogerät nach der Reparatur prüfen. Früher Teil von DIN VDE 0701-0702", "0701-0702 prüfen"),
  q("strom", "DIN EN 50699 (VDE 0702)", "https://www.dinmedia.de/de/norm/din-en-50699/337368479", "Ausgabe 2021-06", "Elektrogeräte regelmäßig prüfen. Früher Teil von DIN VDE 0701-0702", "0701-0702 e-check"),
  q("strom", "DGUV Vorschrift 3", "", "", "Prüfpflicht für Geräte und Anlagen im Betrieb", "uvv"),
  q("strom", "EN 61010-1", "", "", "Sicherheit von Messgeräten, daher kommt CAT II bis CAT IV. Messkreise: IEC 61010-2-030", "multimeter"),
  q("strom", "EN IEC 62368-1", "", "ersetzt EN 60950 und EN 60065", "Sicherheit von Netzteilen, Computern, Audio und Video", "netzteil"),
  q("strom", "IEC 60479-1", "", "", "Ab welchem Strom es für Menschen gefährlich wird", "körperstrom"),
  q("emv", "EN 55032 (CISPR 32)", "", "Klasse B Wohnung, Klasse A Industrie", "Wie stark Multimediageräte stören dürfen", "aussendung"),
  q("emv", "EN 55035 (CISPR 35)", "", "ersetzt EN 55024 und EN 55020", "Wie viel Störung sie aushalten müssen", "störfestigkeit"),
  q("emv", "EN IEC 61000-6-1 bis -6-4", "", "ungerade und gerade: Wohnen und Industrie", "Grundnormen, wenn es keine eigene für das Gerät gibt. -1 und -2 Aushalten, -3 und -4 Stören", "fachgrundnorm"),
  q("emv", "EN IEC 61000-3-2 und -3-3", "", "", "Rückwirkung aufs Stromnetz. Deshalb haben viele Netzteile über 75 W eine PFC", "oberschwingungen"),
  q("emv", "IEC 61000-4-2 bis -4-5", "", "", "Prüfungen: Funke, Funkfeld, schnelle Störimpulse, Überspannung", "esd burst surge"),
  q("platine", "IPC-2221C", "", "2023", "Platinen entwerfen: Abstände, Bohrungen, Leiterbahnen", "layout"),
  q("platine", "IPC-2152", "", "", "Strom in Leiterbahnen mit neueren Messwerten", "leiterbahn"),
  q("platine", "IPC-7351B", "", "dazu IPC-7352 von 2023", "Lötflächen für SMD-Bauteile", "footprint"),
  q("platine", "IPC-A-610J", "", "2024", "Bilder von guten und schlechten Lötstellen", "löten"),
  q("platine", "J-STD-001J", "", "2024", "Anforderungen an gelötete Verbindungen", "löten ipc"),
  q("platine", "IPC-A-600 und IPC-7711/7721", "", "", "Rohe Platinen beurteilen, Baugruppen reparieren", "reparatur"),
  q("platine", "Gerber X2 und X3", "", "von Ucamco", "Dateiformat, das der Platinenhersteller bekommt", "fertigung"),
  q("zeichen", "IEC 60617", "", "", "Schaltzeichen", "schaltplan symbole"),
  q("zeichen", "DIN EN IEC 81346", "", "", "Kennbuchstaben im Schaltschrank wie −Q1, −K1, −F1", "betriebsmittel"),
  q("zeichen", "IEC 60063", "", "", "E-Reihen: warum es 220 und 270 Ω gibt, aber keine 250 Ω", "e12 e24"),
  q("zeichen", "DIN EN 60529", "", "Ausgabe 2014-09, mit Berichtigungen", "IP-Schutzarten wie IP44 und IP67", "ip-code"),
  q("zeichen", "IEC 60050", "https://www.electropedia.org/", "kostenlos als Electropedia", "Amtliche Begriffe der Elektrotechnik", "wörterbuch"), // ungeprüft
  q("zeichen", "DIN EN 60751 und IEC 60584", "", "", "Pt100 und Thermoelemente: Kennlinien und Toleranzen", "temperatur"),
  q("zeichen", "IEC 60034", "", "", "Motoren: Betriebsart S1 bis S10, Wirkungsgrad IE1 bis IE5", "typenschild"),
  q("zeichen", "ISO 1219-1", "", "", "Schaltzeichen für Pneumatik und Hydraulik", "fluid"),
  q("zeichen", "ISO 11898, IEEE 802.3", "", "", "CAN-Bus und Ethernet", "bus netzwerk"),
  q("mechanik", "ISO 286", "", "", "Passungen wie H7 und g6", "toleranz"),
  q("mechanik", "ISO 2768-1", "", "Teil 2 ersetzt durch ISO 22081 (2021)", "Allgemeintoleranzen f, m, c, v auf alten und vielen neuen Zeichnungen. Neue deutsche Tabellen: DIN 2769", "toleranz din 2769"),
  q("mechanik", "ISO 1101 und ISO 5459", "", "", "Form und Lage auf Zeichnungen, etwa eben und rechtwinklig", "gd&t"),
  q("mechanik", "ISO 21920", "", "seit 2021, vorher ISO 4287", "Rauheit Ra und Rz", "oberfläche"),
  q("mechanik", "ISO 128 und ISO 5456", "", "Europa Methode 1, USA Methode 3", "Technische Zeichnungen: Linien und Ansichten", "zeichnung"),
  q("mechanik", "ISO 898 und ISO 3506", "", "", "Schrauben: Klassen 8.8 bis 12.9 und Edelstahl A2, A4", "festigkeit"),
  q("mechanik", "ISO 4762, 10642, 7380", "", "", "Innensechskantschrauben: Zylinderkopf (früher DIN 912), Senkkopf (DIN 7991), Flachkopf", "schraube"),
  q("mechanik", "DIN 471, 472, 6885, 7", "", "", "Sicherungsringe, Passfedern, Zylinderstifte", "normteile"),
  q("mechanik", "ISO 15 und ISO 492", "", "", "Maße und Genauigkeit von Kugellagern", "lager"),
  q("maschine", "EN ISO 12100", "", "", "Risiken einer Maschine beurteilen, damit fängt alles an", "risikobeurteilung"),
  q("maschine", "EN ISO 13849-1 und -2", "", "Fassung 2023, alte bis 15. Mai 2027", "Schutzfunktionen auslegen und nachweisen, Performance Level a bis e", "sicherheit pl"),
  q("maschine", "EN IEC 62061", "", "", "Anderer Weg dafür, rechnet mit SIL", "sicherheit"),
  q("maschine", "EN 60204-1", "", "", "Elektrik an Maschinen: Not-Halt, Aderfarben, Prüfungen", "schaltschrank"),
  q("maschine", "EN ISO 13850, 13855, 13857", "", "", "Not-Halt, Abstand von Lichtgittern, Abstand und Höhe von Zäunen", "schutz"),
  q("maschine", "EN 61800-5-2", "", "", "Sichere Antriebe: STO, SS1, SLS", "servo"),
  q("maschine", "EN ISO 10218-1 und -2", "https://www.ibf-solutions.com/en/seminars-and-news/news/new-standards-for-industrial-robots-en-iso-10218-1-and-2", "Fassung 2025", "Industrieroboter und ihr Einsatz. Teil 2 enthält jetzt auch die Regeln für Zusammenarbeit aus ISO/TS 15066", "cobot"),
  q("maschine", "EN ISO 3691-4", "", "", "Fahrerlose Transportfahrzeuge", "agv amr"),
  q("recht", "Maschinen, (EU) 2023/1230", "", "ab 20. Januar 2027", "Maschinenverordnung, löst die Richtlinie 2006/42/EG ab", "ce maschinenrichtlinie"),
  q("recht", "EMV, 2014/30/EU", "", "", "Geräte dürfen nicht stören", "ce"),
  q("recht", "Funk, 2014/53/EU (RED)", "", "Netzschutz seit 1. August 2025", "Alles mit Funk. Regeln zu IT-Sicherheit über EN 18031", "ce wlan"),
  q("recht", "ETSI EN 300 220 und EN 300 328", "", "", "Sendeleistung und Sendezeit bei 868 MHz und 2,4 GHz", "lora wlan"),
  q("recht", "Cyber Resilience Act, (EU) 2024/2847", "", "Meldepflicht seit 11. September 2026, alles ab 11. Dezember 2027", "IT-Sicherheit von Produkten mit Software", "cra"),
  q("recht", "RoHS, WEEE, REACH", "", "2011/65/EU, 2012/19/EU, 1907/2006", "Verbotene Stoffe wie Blei, Rücknahme alter Geräte, Chemikalien", "bleifrei"),
];

/* ------------------------------------------------------------------ Drohnen */
export const DROHNEN_GRUPPEN = { video: "Video", doku: "Anleitungen", forum: "Foren", werkzeug: "Programme", recht: "Recht", buch: "Theorie" };
export const DROHNEN = [
  q("video", "Joshua Bardwell", "https://www.youtube.com/@JoshuaBardwell", "Englisch", "Betaflight, Einstellen, Fehlersuche. Erklärt das Warum. Wenn nur eine Quelle, dann diese", "youtube tuning"), // ungeprüft
  q("video", "Chris Rosser", "https://www.youtube.com/@ChrisRosser", "Englisch", "Motoren und Propeller, gemessen und gerechnet. Verkauft auch eigene Hardware", "youtube antrieb"), // ungeprüft
  q("video", "UAVTech, Le Drib, Mads Tech", "", "Englisch, YouTube", "PID-Einstellung, Flugstil, Bauen und Reparieren", "youtube"),
  q("doku", "Oscar Liang", "https://oscarliang.com/", "Englisch", "Beste schriftliche Anleitungen zu Bau, Teilen und Einrichtung, wird gepflegt", "bauanleitung"),
  q("doku", "FPV Know-It-All", "https://www.fpvknowitall.com/", "Englisch", "Aktuelle Einkaufslisten je Drohnentyp von Joshua Bardwell", "kaufen teile"),
  q("doku", "Betaflight", "https://betaflight.com/docs/wiki", "Englisch", "Offizielle Anleitung. Bei Widerspruch zu einem Video gilt sie", "firmware"),
  q("doku", "ExpressLRS", "https://www.expresslrs.org/", "Englisch", "Funkstrecke binden, Paketraten, welche Versionen zusammenpassen", "elrs"),
  q("doku", "EdgeTX", "https://edgetx.org/", "Englisch", "Software der Fernsteuerung: Modelle, Mischer, Ansagen", "sender"),
  q("doku", "INAV-Wiki", "https://github.com/iNavFlight/inav/wiki", "Englisch", "GPS, Wegpunkte, Flugzeuge", "navigation"),
  q("doku", "AM32 und Bluejay", "https://github.com/am32-firmware/AM32", "Englisch", 'Offene Software für Motorregler, <a href="https://github.com/bird-sanctuary/bluejay">Bluejay hier</a>', "esc"),
  q("doku", "Schubtabellen der Motorhersteller", "", "T-Motor, iFlight, BrotherHobby, Emax", "Schub, Strom und Wirkungsgrad je Propeller. Untereinander nur grob vergleichbar", "motor"),
  q("forum", "IntoFPV", "https://intofpv.com/", "Englisch", "Erste Adresse für ein konkretes Fehlerbild", "hilfe"),
  q("forum", "RCGroups", "https://www.rcgroups.com/multirotor-drone-talk-579/", "Englisch", "Riesiges Archiv, gut für alte Teile", "archiv"), // ungeprüft
  q("forum", "r/fpv und r/Multicopter", "https://www.reddit.com/r/fpv/", "Englisch", 'Schnelle Hilfe, <a href="https://www.reddit.com/r/Multicopter/">zweites Forum hier</a>. Begründete Antworten zählen mehr als beliebte', "reddit"), // ungeprüft
  q("forum", "FPV-Community.de", "", "Deutsch", "Kleiner, aber richtig für Plätze und Versicherung", "forum"),
  q("forum", "MultiGP", "https://www.multigp.com/", "Englisch", "Rennen, Strecken, Kanalpläne", "race"),
  q("werkzeug", "Gyroflow", "https://gyroflow.xyz/", "kostenlos", "Video ruhig rechnen mit den Lagedaten der Drohne", "stabilisierung"),
  q("werkzeug", "Blackbox Explorer, PIDtoolbox", "", "Englisch", "Flugaufzeichnung auswerten, macht Einstellen messbar", "tuning"),
  q("werkzeug", "Velocidrone, Liftoff, Uncrashed", "", "kosten Geld", "Simulatoren mit echter Fernsteuerung: genau, Freestyle, dazwischen. Spart viele Abstürze", "üben"),
  q("recht", "Luftfahrt-Bundesamt", "https://www.lba.de/", "Deutsch", "Registrieren und Kompetenznachweis machen", "lba e-id"),
  q("recht", "DIPUL", "https://www.dipul.de/", "Deutsch", "Offizielle Karte, wo du fliegen darfst. Apps sind bequemer, aber nicht verbindlich", "karte zonen"), // ungeprüft
  q("recht", "EASA", "https://www.easa.europa.eu/en/domains/civil-drones", "Englisch", "EU-Regeln verständlich erklärt", "kategorie open"),
  q("recht", "Verordnung (EU) 2019/947", "https://eur-lex.europa.eu/eli/reg_impl/2019/947/oj", "alle EU-Sprachen", "Der Gesetzestext selbst", "eu"),
  q("recht", "Bundesnetzagentur", "https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/Allgemeinzuteilungen/start.html", "Deutsch", "Erlaubte Kanäle und Sendeleistung. Viele Importgeräte können mehr, als sie dürfen", "frequenz"),
  q("recht", "DMFV und DAeC", "https://www.dmfv.aero/", "Deutsch", 'Versicherung und Flugplätze über den Verein, <a href="https://www.daec.de/">DAeC hier</a>', "haftpflicht verband"),
  q("buch", "Introduction to Multicopter Design and Control", "", "Quan Quan, Springer 2017", "Die ganze Theorie hinter Multicoptern", "lehrbuch"),
  q("buch", "Small Unmanned Aircraft", "", "Beard, McLain, Princeton", "Lageschätzung und Navigation, anspruchsvoll", "lehrbuch"),
  q("buch", "Multirotor Aerial Vehicles", "", "Mahony, Kumar, Corke, IEEE 2012", "Ein Aufsatz, der die Flugphysik kurz herleitet", "paper"),
  q("buch", "Rothammels Antennenbuch", "", "Deutsch, auf Englisch: ARRL Antenna Book", "Antennen von Grund auf", "hf funk"),
];

/* --------------------------------------------------------------------- Holz */
export const HOLZ_NORMEN = [
  q("", "DIN EN 350", "", "Ausgabe 2016-12", "Wie lange Holzarten ohne Schutz halten"),
  q("", "DIN 68800-2", "", "Ausgabe 2022-02", "Holz schützen durch Bauweise: Wasser ableiten, trocknen lassen, Holzfeuchte"),
  q("", "DIN EN 204", "", "Ausgabe 2016-11", "Leimklassen D1 bis D4"),
  q("", "DIN EN 300, 312, 622", "", "", "Platten: OSB, Spanplatte, Faserplatte"),
  q("", "DIN 18356", "", "", "Parkett: Randfugen, wann der Boden trocken genug ist"),
  q("", "DIN EN 1995-1-1", "", "Abschnitt 8.7.2, früher DIN 1052", "Tragende Schrauben im Holz. Dazu die Zulassungen (ETA) von SPAX und Würth ASSY"),
  q("", "TRGS 553", "", "", "Holzstaub: Absaugen und Grenzwerte. Dazu die DGUV-Hefte zur Holzbearbeitung"),
];
export const HOLZ_BUECHER = [
  q("", "Wood Handbook", "", "USDA, FPL-GTR-282, Englisch, kostenlos", "Schwinden, Trocknen, Schrauben im Hirnholz. Kapitel 4, 8 und 13"),
  q("", "Understanding Wood", "", "R. Bruce Hoadley, Englisch", "Warum Holz arbeitet und sich verzieht"),
  q("", "Der Möbelbau", "", "Fritz Spannagel, Deutsch", "Rahmen, Verbindungen, Maße, Fachwörter"),
  q("", "The Anarchist's Tool Chest", "", "Christopher Schwarz, Englisch", "Welches Handwerkzeug man wirklich braucht"),
  q("", "Essential Woodworking Hand Tools", "", "Paul Sellers, Englisch", "Sägen, Hobeln, Stemmen, Schärfen"),
  q("", "The Essential Woodworker", "", "Robert Wearing, Englisch", "Von Hand abrichten, Schlitz und Zapfen"),
  q("", "The Complete Guide to Sharpening", "", "Leonard Lee, Englisch", "Winkel, Steine, Grat, Ziehklinge"),
  q("", "Swedish Carving Techniques", "", "Wille Sundqvist, Englisch", "Löffel und Grünholz, sichere Schnitte"),
];
export const HOLZ_PRAXIS = [
  q("", "Leim", "", "Ponal, Titebond", "Presszeiten, D3, Kontakt mit Lebensmitteln nach dem Aushärten"),
  q("", "Terrassendielen", "", "Hersteller und Holzhandel, HolzWerken", "Fugen, Gefälle, Abstand der Balken höchstens 20 × Dielendicke, welche Seite nach oben"),
  q("", "Handwerkzeug", "", "Dictum, Feine Werkzeuge, Veritas, Lie-Nielsen, Ulmia, Kirschen", "Anleitungen zu Hobel, Säge und Schärfwinkeln"),
  q("", "Verbindungen im Test", "", "Matthias Wandel (woodgears.ca), Fine Woodworking 203, Wood Magazine 173", "Was wie viel hält. Schraubenlängen nach Kreg und McFeely's"),
  q("", "Leimholz", "", "Tischlerregeln", "Breite und Dicke der Streifen, Jahresringe im Wechsel, gleiche Holzfeuchte"),
  q("", "Preise und Größen", "", "Deutschland, Stand 2026", "Baumarkt und Holzhandel, nur zur Planung"),
];

/* --------------------------------------------------------------------- Funk */
export const MESH = [
  q("", "Meshtastic-Anleitung", "https://meshtastic.org/docs/", "Englisch", "Einstellungen, Verschlüsselung, Geräte, Fragen und Antworten"),
  q("", "Firmware", "https://github.com/meshtastic/firmware/releases", "Stand Oktober 2026", "Beta 2.7.26 vom Juni ist die empfohlene. 2.8.0 wurde zurückgezogen, 2.8.1 ist noch Alpha"),
  q("", "Quelltext", "https://github.com/meshtastic/firmware", "Englisch", "Regionen, Presets und Sendezeit nachlesen: <code>src/mesh/RadioInterface.cpp</code>. Feldgrößen in <a href=\"https://github.com/meshtastic/protobufs\">protobufs</a>"),
  q("", "Meshtastic-Blog", "https://meshtastic.org/blog/", "Englisch", "Welche Geräterolle, warum weg von LongFast, neue Verschlüsselung"),
  q("", "Werkzeuge", "https://flasher.meshtastic.org", "kostenlos", 'Firmware aufspielen, dazu <a href="https://client.meshtastic.org">Web-Client</a> und <a href="https://site.meshtastic.org">Reichweite planen</a>'),
  q("", "Leute und Karten", "", "", 'Lokale Gruppen, Discord, meshmap.net und mehr: <a href="meshtastic.html#community">Community</a>'),
];
export const MESH_GERAETE = [
  q("", "LilyGo", "https://lilygo.cc", "Englisch", 'T-Deck, T-Echo, T-Beam, T-Lora Pager. <a href="https://github.com/Xinyuan-LilyGO">Schaltpläne und Code</a>'),
  q("", "Heltec", "https://docs.heltec.org", "Englisch", "LoRa32 V3 und V4, Wireless Tracker und Paper, T114, MeshPocket"),
  q("", "RAKwireless", "https://docs.rakwireless.com", "Englisch", "WisBlock 4631, WisMesh Pocket, Tag, Repeater"),
  q("", "Seeed Studio", "https://wiki.seeedstudio.com", "Englisch", "SenseCAP T1000-E, Indicator, Wio Tracker L1"),
  q("", "B&amp;Q Consulting", "https://wiki.bqvoy.com/", "Englisch", "Station G2, Nano G2 Ultra"),
  q("", "Semtech", "https://www.semtech.com/products/wireless-rf/lora-connect", "Englisch", "Funkchips SX1262, SX1276, SX1280, LR1121. LoRa-Sendezeit: AN1200.13"),
];
export const FUNKRECHT = [
  q("", "Bundesnetzagentur", "https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/Allgemeinzuteilungen/start.html", "Deutsch", "Was ohne Anmeldung erlaubt ist: CB, PMR446, Freenet, 868 MHz (SRD Vfg 91/2025)"),
  q("", "ETSI EN 300 220-2", "https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.02.01_60/en_30022002v030201p.pdf", "Englisch, V3.2.1 von 2018", "Teilbänder, Sendeleistung und Sendezeit, Anhang B"),
  q("", "ERC/REC 70-03", "https://docdb.cept.org", "Englisch", "Europäische Tabelle für Funk mit kurzer Reichweite. Dazu EU-Beschlüsse 2006/771/EG und 2025/105"),
  q("", "Amateurfunkverordnung", "https://www.gesetze-im-internet.de/afuv_2005/__16.html", "Deutsch", "§ 16: Klartext Pflicht, Verschlüsseln verboten. § 11: Rufzeichen nennen"),
  q("", "TDDDG", "https://www.gesetze-im-internet.de/ttdsg/__5.html", "Deutsch", "§ 5 und § 27: Fremde Funkgespräche abhören ist strafbar"),
];
export const RUNDFUNK = [
  q("", "short-wave.info", "https://www.short-wave.info/", "Englisch", "Wer sendet gerade auf Kurzwelle, und in welcher Sprache"),
  q("", "EiBi", "https://www.eibispace.de/", "Englisch", "Komplette Kurzwellenliste, zweimal im Jahr neu"), // ungeprüft
  q("", "fading.de", "https://www.fading.de/", "Deutsch", "Einführung in die Kurzwelle, Empfangstipps, Senderpläne"),
  q("", "MWList und FMScan", "https://www.mwlist.org/", "Englisch", 'Mittelwelle weltweit, <a href="https://www.fmscan.org/">UKW nach Standort</a>'), // ungeprüft
  q("", "HFCC", "https://www.hfcc.org/", "Englisch", "Saisonpläne der großen Sender"), // ungeprüft
  q("", "WRTH", "https://wrth.org/", "Englisch, kostet Geld", "Das Jahrbuch aller Radiosender"),
  q("", "SWLing Post und Jay Allen", "https://swling.com/", "Englisch", 'Tests von Weltempfängern, auch R-108. <a href="https://radiojayallen.com/">Vergleiche bei Jay Allen</a>'),
  q("", "R-108 bedienen", "https://www.friendlyskies.net/hamradio/radiwow-r-108-operation-guide", "Englisch", 'Alle Tastenkombinationen. <a href="https://www.xhdata.com.cn/">Hersteller XHDATA</a>'),
];
export const AUSBREITUNG = [
  q("", "50ohm.de", "https://50ohm.de/", "Deutsch", "Lernseite des DARC für die Amateurfunkprüfung: Wellen, Antennen, Technik"),
  q("", "Funkwetterlexikon", "https://www.darc.de/der-club/referate/hf/funkwetterlexikon/", "Deutsch", "Begriffe rund um Sonne und Kurzwelle"),
  q("", "NOAA Space Weather", "https://www.spaceweather.gov/", "Englisch", "Sonnenstürme und Funkausfälle, aktuell"),
  q("", "ÖVSV-Wiki", "https://wiki.oevsv.at/", "Deutsch", "Bandpläne und Ausbreitung"),
  q("", "Rothammels Antennenbuch", "", "Deutsch", "Antennen von Grund auf. Auf Englisch: ARRL Antenna Book"),
];

/* ----------------------------------------------------------------- Programme */
export const TOOL_GRUPPEN = { platine: "Platine", sim: "Simulieren", rechner: "Rechner", code: "Auswerten", firmware: "Firmware", mess: "Messen", cad: "CAD und 3D", robotik: "Robotik", teile: "Teile finden", haus: "Zuhause", ki: "Lokale KI" };
const O = "kostenlos, offen";
export const TOOLS = [
  q("platine", "KiCad", "https://www.kicad.org/", O, "Schaltplan, Platine und Fertigungsdaten. Aktuell Version 10. Die richtige Wahl für fast alles", "pcb layout"),
  q("platine", "EasyEDA", "https://easyeda.com/", F, "Platine im Browser, direkt bei JLCPCB bestellen. Leichter Einstieg, dafür an den Anbieter gebunden", "pcb lcsc"),
  q("platine", "InteractiveHtmlBom", "https://github.com/openscopeproject/InteractiveHtmlBom", O, "Zeigt beim Löten, wo jedes Bauteil hinkommt", "bestückung kicad"), // ungeprüft
  q("sim", "Falstad", "https://www.falstad.com/circuit/", F, "Schaltung im Browser, Strom fließt sichtbar. Ideal zum Verstehen", "simulator"),
  q("sim", "LTspice", "https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html", F, "Analoge Schaltungen genau rechnen, mit Modellen echter Bauteile", "spice"),
  q("sim", "ngspice", "https://ngspice.sourceforge.io/", O, "Rechenkern, steckt auch in KiCad. Gut für automatische Läufe", "spice"),
  q("sim", "Wokwi", "https://wokwi.com/", "Grundumfang kostenlos", "Arduino, ESP32 und Pico im Browser testen, ohne Hardware", "arduino"),
  q("sim", "Tinkercad Circuits", "https://www.tinkercad.com/circuits", F, "Allererster Einstieg mit Steckbrett und Arduino", "kinder schule"),
  q("sim", "Digital", "https://github.com/hneemann/Digital", O, "Logikschaltungen zeichnen und laufen lassen", "gatter logik"),
  q("sim", "Verilator und GTKWave", "https://www.veripool.org/verilator/", O, "FPGA-Entwürfe prüfen und Signale ansehen", "hdl"),
  q("sim", "Renode", "https://renode.io/", O, "Ganze Mikrocontroller simulieren, für automatische Tests", "firmware test"),
  q("rechner", "Saturn PCB Toolkit", "https://saturnpcb.com/saturn-pcb-toolkit/", "kostenlos, Windows", "Leiterbahn, Impedanz, Via, Wärme", "pcb"),
  q("rechner", "Leiton Leiterbahnrechner", "https://www.leiton.de/leiton-tools-leiterbahnerwaermung.html", "kostenlos, Deutsch", 'Wie warm wird die Leiterbahn. Geht auch <a href="leiterplatte-kicad.html#leiterbahn">hier im Handbuch</a>', "strom"),
  q("rechner", "Okawa Filter Design", "http://sim.okawa-denshi.jp/en/Fkeisan.htm", "kostenlos, Englisch", "Aktive und passive Filter mit Kurve", "tiefpass"), // ungeprüft
  q("rechner", "TI WEBENCH", "https://www.ti.com/design-resources/design-tools-simulation/webench-power-designer.html", "kostenlos mit Anmeldung", "Schaltnetzteil mit Teileliste fertig vorschlagen lassen", "buck regler"), // ungeprüft
  q("rechner", "Würth REDEXPERT", "https://www.we-online.com/redexpert", F, "Passende Spule finden, mit gemessenen Verlusten", "drossel"),
  q("rechner", "Wolfram Alpha", "https://www.wolframalpha.com/", "Grundumfang kostenlos", "Gleichungen lösen und Einheiten umrechnen", "mathe"), // ungeprüft
  q("code", "Jupyter mit NumPy und SciPy", "https://jupyter.org/", O, "Messwerte auswerten und zeichnen, in Python", "python fft"), // ungeprüft
  q("code", "python-control", "https://python-control.readthedocs.io/", O, "Regler berechnen, Bode-Diagramme", "regelung"),
  q("code", "GNU Octave", "https://octave.org/", O, "Läuft mit MATLAB-Skripten", "matlab"), // ungeprüft
  q("code", "Compiler Explorer", "https://godbolt.org/", F, "Zeigt sofort, was der Compiler aus C macht", "assembler"), // ungeprüft
  q("firmware", "PlatformIO", "https://platformio.org/", F, "Arduino- und ESP-Projekte ordentlich bauen, holt alles Nötige selbst", "arduino"),
  q("firmware", "ESP-IDF", "https://docs.espressif.com/projects/esp-idf/", F, "Offizielle Umgebung für den ESP32", "esp32"),
  q("firmware", "Zephyr", "https://www.zephyrproject.org/", O, "Betriebssystem für viele Chips. Schwerer Einstieg", "rtos"),
  q("firmware", "STM32CubeMX", "https://www.st.com/en/development-tools/stm32cubemx.html", F, "Pins und Takt bei STM32 anklicken statt programmieren", "stm32"),
  q("firmware", "probe-rs und OpenOCD", "https://probe.rs/", O, 'Programm aufspielen und Fehler suchen. <a href="https://openocd.org/">OpenOCD</a> kann mehr Chips, ist aber umständlicher', "debug swd"),
  q("firmware", "MCUboot", "https://docs.mcuboot.com/", O, "Sichere Updates mit Signatur", "ota bootloader"),
  q("mess", "PulseView (sigrok)", "https://sigrok.org/", O, "Logikanalysator am PC, liest I²C, SPI, UART und viele mehr", "protokoll"),
  q("mess", "OpenHantek", "https://github.com/OpenHantek/OpenHantek6022", O, "Bessere Software für günstige USB-Oszilloskope", "oszilloskop"),
  q("mess", "Audacity und REW", "https://www.audacityteam.org/", F, "Signale bis etwa 20 kHz mit der Soundkarte messen", "audio spektrum"),
  q("cad", "FreeCAD", "https://www.freecad.org/", O, "Gehäuse und Halter zeichnen, liest Platinen aus KiCad", "3d"),
  q("cad", "OpenSCAD", "https://openscad.org/", O, "Teile als kleines Programm schreiben", "parametrisch"), // ungeprüft
  q("cad", "CadQuery und build123d", "https://github.com/CadQuery/cadquery", O, "Das Gleiche in Python, speichert auch STEP", "python"), // ungeprüft
  q("cad", "PrusaSlicer und OrcaSlicer", "https://github.com/prusa3d/PrusaSlicer", O, "3D-Druck vorbereiten", "slicer"), // ungeprüft
  q("cad", "MeshLab", "https://www.meshlab.net/", O, "Kaputte STL-Dateien und Scans reparieren", "stl"),
  q("cad", "Inkscape", "https://inkscape.org/", O, "Frontplatten, Schilder, Vorlagen für den Laser", "vektor"), // ungeprüft
  q("robotik", "ROS 2", "https://docs.ros.org/", O, "Baukasten für Roboter. Version mit Langzeitpflege (LTS) nehmen, am besten auf Ubuntu", "ros"), // ungeprüft
  q("robotik", "Gazebo", "https://gazebosim.org/", O, "Roboter simulieren. Reibung und Stöße sind nur Näherung", "simulation"),
  q("robotik", "MoveIt 2", "https://moveit.ai/", O, "Bewegungen für Roboterarme planen", "kinematik"),
  q("teile", "Octopart", "https://octopart.com/", F, 'Preis, Lager und Datenblatt über viele Händler. Zweite Suche: <a href="https://www.findchips.com/">FindChips</a>', "bauteil datenblatt"),
  q("teile", "SnapMagic (früher SnapEDA)", "https://www.snapeda.com/", "kostenlos mit Anmeldung", "Fertige Symbole und Footprints. Immer mit dem Datenblatt vergleichen", "kicad footprint"),
  q("haus", "Home Assistant", "https://www.home-assistant.io/", O, "Smarthome im eigenen Netz, nimmt auch Selbstgebautes auf", "smarthome esphome"), // ungeprüft
  q("haus", "Node-RED", "https://nodered.org/", O, "Abläufe zusammenklicken: wenn Sensor, dann Aktion", "automation"),
  q("haus", "Mosquitto", "https://mosquitto.org/", O, "Verteilt MQTT-Nachrichten, läuft auf jedem kleinen Rechner", "mqtt broker"), // ungeprüft
  q("haus", "Grafana", "https://grafana.com/", O, "Messwerte über die Zeit als Kurven, meist mit InfluxDB", "dashboard"), // ungeprüft
  q("ki", "Ollama", "https://ollama.com/library", O, "Modelle laden und starten, mit großer Bibliothek", "llm sprachmodell lokal"),
  q("ki", "LM Studio", "https://lmstudio.ai/", "Kostenlos, nicht offen", "Chatprogramm mit Modellsuche, zeigt an, was auf deinen Rechner passt", "llm sprachmodell lokal"), // ungeprüft
  q("ki", "Open WebUI", "https://docs.openwebui.com/", "Kostenlos, eigene Lizenz", "Chat im Browser für alle im Haus, mit Dokumentensuche", "llm rag ollama"),
  q("ki", "Hugging Face", "https://huggingface.co/", "Kostenlos", "Größtes Lager für offene Modelle, mit Lizenz und Beschreibung", "modelle gguf safetensors"),
  q("ki", "OpenCode", "https://opencode.ai/", O, "Agent, der in einem Projektordner Dateien ändert, auch mit lokalen Modellen", "programmieren agent"),
  q("ki", "ComfyUI", "https://docs.comfy.org/", O, "Bilder, Videos und 3D-Figuren aus fertigen Vorlagen", "bild video 3d"),
  q("ki", "Buzz", "https://github.com/chidiwilliams/buzz", O, "Aufnahmen in Text und Untertitel umwandeln", "whisper transkription"),
  q("ki", "PocketPal", "https://github.com/a-ghorbani/pocketpal-ai", O, "Modelle direkt auf dem Handy", "handy offline gguf"),
  q("ki", "Kiwix", "https://get.kiwix.org/en/solutions/applications/kiwix-reader/", O, "Wikipedia und andere Nachschlagewerke ohne Internet", "offline wikipedia notfall"),
  q("ki", "Unsloth", "https://unsloth.ai/docs", O, "Modelle anpassen, mit fertigen Notebooks", "feintraining lora"),
];
