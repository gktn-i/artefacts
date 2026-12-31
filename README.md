# bib

Ein Handbuch zum Nachschlagen: Elektronik, Werkstatt, Robotik, Holz, Küche und
Messer, Funk, Homelab, Lokale KI, Foto, Draußen & Garten und Physik im Alltag. <https://bib.gktn.dev>

Gebaut mit [Astro](https://astro.build), Volltextsuche über [Pagefind](https://pagefind.app).
Jeder Push auf `main` baut und deployt automatisch (GitHub Actions → Pages).
Alle Inhalte stehen fertig im HTML, damit die Volltextsuche sie findet und die Seiten auch ohne JavaScript
vollständig lesbar sind.

## Oberfläche

Zuerst fürs Handy gebaut, auf dem Desktop dieselben Bausteine in anderer Anordnung.

- **Nüchtern wie ein Nachschlagewerk:** Text, dünne Linien, kleine Schriftgrade. Keine
  Farbflächen, Bilder oder dicken Knöpfe in der Oberfläche.
- **Startseite:** Suche und Verzeichnis aller Bereiche mit ihren Themen. Alphabetisch,
  Nachschlagen und Rechner zuletzt. Kein Bereich sticht hervor.
  Darunter die zuletzt gelesenen Seiten (nur auf diesem Gerät gespeichert).
- **Wechseln geht von jeder Seite aus.** Desktop: oben alle Bereiche, links ein
  Baum mit Themen, Seiten und den Unterpunkten der offenen Seite. Handy: Themen oben zum Wischen, „Seite 3
  von 9“ für die Seiten, „Menü“ in der Leiste unten für alles zusammen
  (`src/scripts/menue.js`). Kurze Namen für oben: `tab` je Hub in der Registry, sonst gilt `name`.
- **Zurück** steht auf jeder Seite fest im Kopf und macht dasselbe wie die Taste im Browser.
  Wer von außen kommt, landet eine Ebene höher.
- **Jeder Bereich hat eine Farbe**, sie steht nur an kleinen Stellen: Punkt, Unterstrich,
  Verweis. Festgelegt mit `[data-b=<hub-id>]` in `src/styles/schale.css`, ein neuer Hub
  ohne Eintrag bekommt Grau.
- **Die Antwort steht fett vorn:** erstes `<b>` in `.kurz`. Die Fundstelle der Suche ist
  auf der Seite gelb hinterlegt.
- **Logo:** drei farbige Streifen, vom gelben Marker zusammengehalten: die Bereiche als
  Bündel. Daneben „gktn.dev“. Vorlage ist `public/favicon.svg`; `apple-touch-icon.png`,
  `favicon-48.png` und `icon-*.png` sind daraus gerendert.
- **Bereich:** Auf dem Desktop stehen alle Seiten offen neben ihrem Thema, auf dem Handy
  klappt ein Thema auf. `hub-x.html#<modul-id>` führt direkt zu einem Thema.
- **Szenarien:** Lagen aus dem Alltag („Internet geht nicht“) unter den Themen, auf dem
  Handy umschaltbar. Zwei bis vier kurze Sätze geben die Antwort gleich dort, ohne Wegklicken.
  Am Ende steht höchstens ein Link. `hub-x.html#fall-<id>` öffnet eins direkt, die Suche findet sie über Titel und
  Stichwörter. Kein Lernpfad: Jedes Szenario steht für sich.
- **Thema:** Alle Abschnitte stehen im HTML, einer ist sichtbar. Unten geht es zur vorigen
  und nächsten Seite. Jeder Wechsel ist ein eigener Eintrag im Verlauf, Zurück führt an die
  alte Leseposition.
- **Suche** (`/`, Strg K, ⌘K): erst Antworten (Tabellenzeilen, Glossar, Formeln), dann
  Seiten und Rechner, dann Volltext über Pagefind. Ein Treffer springt zur Zeile und
  streicht sie an. `src/build/suche.mjs` baut die Daten nach jedem Build aus den fertigen
  Seiten, neue Inhalte sind also von selbst dabei.
- **Rechner:** `rechner.html` listet alle `.calc` im Handbuch, ebenfalls von selbst.
  Kurze Namen stehen in `src/data/rechner-namen.json` (Überschrift → Name).
- **Merken:** Lesezeichen im Browser, ohne Konto.
- **Bewegung** (GSAP) nur als Antwort auf einen Tipp: Blatt, Aufklappen, Sortieren, Merken.
  Kopf und Seitenwechsel stehen still. Bei `prefers-reduced-motion`
  bleibt alles still.
- **Hell und dunkel:** folgt dem System, bis man im Kopf (Handy: Startseite oder Menü)
  umschaltet. Nur `[data-hbx-theme=dark]` benutzen, nie `prefers-color-scheme`, sonst
  passt es nach dem Umschalten nicht zusammen.
- **Ohne JavaScript** sind alle Abschnitte untereinander lesbar. **Druck:** nur der
  Inhalt, immer hell.

Schrift: IBM Plex Sans, selbst gehostet über Fontsource. In den Inhalten
nie kleiner als 14 px, das erledigt `src/build/lesbar.mjs` beim Build.

## Struktur

```
src/data/registry.json     EINZIGE Datenquelle: Hubs → Bereiche → Module → Abschnitte
                           (inkl. groups für die Abschnitts-Navigation, alias und
                           moved für alte Anker, style und scripts für Design und
                           Verhalten, related für Quervernetzung, tasks je Hub
                           für den Schnellzugriff nach Aufgabe)
src/data/redirects.json    Weiterleitungen aufgelöster Dateien: alte Adresse → neue,
                           je Anker (map) mit Rückfallziel (to)
src/content/<modul>/       Inhalte: eine .astro-Datei pro Abschnitt
                           + optional _style.css (modulspezifisches, gescopetes CSS)
src/data/kurz.json         eine Zeile je Modul unter dem Namen (fehlt sie: Stichwörter)
src/data/faelle.json       Szenarien je Bereich: Titel, Stichwörter (k), der eine Link
                           (mehr) und Sätze mit Beleg (modul#abschnitt, wird nicht
                           angezeigt). Werte im Satz müssen auf der Belegseite stehen
src/data/rechner-namen.json  kurze Namen für die Rechnerliste
src/pages/index.astro      Startseite
src/pages/[slug].astro     Bereiche + Themen (URL bleibt <name>.html)
src/pages/rechner.astro    alle Rechner
src/pages/[umzug].astro    baut aus redirects.json die Weiterleitungsseiten
src/pages/404.astro        404-Seite mit Suchvorschlag aus der Adresse
src/layouts/Base.astro     Gerüst: Kopf, Leiste, Suche, Blatt, Schrift, Meta
src/scripts/               Oberfläche: app (Einstieg), seite (Thema), suche, gemerkt,
                           dialoge, menue, weiche (Anker vor dem ersten Bild)
src/build/                 suche (Suchdaten und Rechnerliste), lesbar (Mindestschrift)
src/components/            Felder, Band, Ic, SectionBody (IDs für Überschriften und
                           Rechner), Bausteine für Inhalte: CutsSection, Profiles
                           (Eignungstabellen), RateTable (Vergleichstabelle)
src/lib/anchors.mjs        vergibt beim Build die IDs aller Überschriften (h2–h4)
src/content.config.ts      schaltet Astros Auto-Collections für src/content/ ab
src/styles/schale.css      Farben, Kopf, Felder, Listen, Suche, Blatt, Druck
src/styles/inhalt.css      Aussehen aller Bausteine in den Inhalten, gewinnt gegen
                           die Modul-Stylesheets
src/styles/kueche.css      gemeinsames Vokabular der Küchen-Module (.mx-sys)
src/content/_homelab.css   Codeblöcke, Balken und Checklisten der Homelab-Module (.mx-homelab)
src/content/_ki.css        Token-Kästchen und Gesprächsbeispiele im Bereich Lokale KI (.mx-ki)
src/components/Vorlage.astro  Text zum Kopieren. Den Knopf „Kopieren“ bekommt jeder Codeblock
                           (src/scripts/kopieren.js)
src/components/Wahl.astro   Auswahlhilfe „wenn, dann“
src/components/Werte.astro  Zwei bis sechs große Zahlen
public/assets/mod-homelab.js  Homelab-Rechner: data-hl="raid|strom|usv|subnetz|poe"
public/assets/mod-<id>.js  Funktions-JS einzelner Module (Rechner, Tabellen, Folds)
```

Drei Ebenen: **Start, Bereich, Thema**. Die Suche führt von überall direkt ans Ziel.

**Aufgaben als Suchhilfe.** Ein Hub kann in der Registry `tasks` tragen: Aufgaben wie
*Bauteil finden* mit Stichwörtern (`k`) und Links auf die passenden Abschnitte. Die Suche
findet diese Abschnitte dann auch über die Stichwörter. Der Build prüft jeden Link.
Hubs: ⚡ Elektronik · 🔧 Werkstatt & 3D-Druck · 🤖 Robotik & Drohnen · 🪵 Holz · 🍳 Küche & Messer · 📡 Funk · 🖥️ Homelab · 💬 Lokale KI · 📷 Foto · 🌲 Draußen & Garten · 🧲 Physik & Alltag · 📖 Nachschlagen.
Zusammen 47 Module mit 500 Abschnitten.

**Handbuch, kein Lernpfad.** Man schlägt nach, man arbeitet nichts der Reihe nach
ab. Keine Stufenpläne, keine Lesereihenfolgen. Jedes Thema steht an genau einer
Stelle, andere Module verlinken dorthin. Drei Dinge gibt es deshalb nur einmal:
das Glossar (`glossar`), den Bauteil-Katalog (`bauteile`) und die Quellen
(`quellen`). Neue Begriffe und Quellen kommen dort dazu, nicht in ein eigenes
Glossar je Modul.

**Alte Adressen bleiben gültig.** Zieht etwas um, gibt es drei Stufen: `alias`
(neuer Anker im selben Modul), `moved` (Abschnitt liegt jetzt in einem anderen
Modul, das alte Modul gibt es noch) und `src/data/redirects.json` (die ganze Datei
ist aufgelöst).

## Wie ein Modul funktioniert

- **Registry-Eintrag** bestimmt Name, Hub, Abschnitte (`sections`), Gruppen
  (`groups`), Anker-Aliase (`alias`, `moved`), Design (`style`), Skripte
  (`scripts`) und Quervernetzung (`related`).
- **Ein Abschnitt = eine Datei** unter `src/content/<id>/<hash>.astro`. Der Build
  bricht ab, wenn Registry und Dateien auseinanderlaufen.
- **Die Oberfläche liefert:** Abschnittsliste, Adressen (`<name>.html#<hash>`, auch
  `#abschnitt--überschrift` und alte Anker über `alias`), „Auf dieser Seite“ bei langen
  Abschnitten, Merken, Suche, Hell und Dunkel.
- **Anker entstehen beim Build:** Die Abschnittsüberschrift trägt die ID des
  Abschnitts, jede h2–h4 darin `<abschnitt>--<slug>` (`src/lib/anchors.mjs`,
  Rechner `<abschnitt>--rechner-<n>`). Nur so kennt Pagefind die Fundstellen.
- **Modul-Verhalten** (Rechner, sortierbare Tabellen, Filter, Faltabschnitte) liegt in
  `public/assets/mod-<id>.js` und wird über `scripts` in der Registry eingebunden,
  auch mehrere je Modul.
- **Modul-Design:** `_style.css` im Content-Ordner, alles unter `.mx-<id>` gescoped —
  kollidiert mit nichts. Kleine Module kommen ganz ohne aus (`src/styles/kueche.css`).
- **Gemeinsame Stylesheets über Modulgrenzen hinweg:** `style` in der Registry
  setzt die Klassen des Containers (`mx-mecha` für Technik,
  `mx-holz`, `mx-messer`, `mx-sys`). Die Stylesheets liegen einmal in
  `src/content/_mecha.css`, `_wissen.css`, `_holz.css` und
  `_schaubild.css` (Küche, Messer, Foto), jeder Abschnitt importiert, was er braucht.
  Mischt ein Modul Abschnitte mit verschiedenem Design, steht `style` am Abschnitt
  statt am Modul. Innerhalb eines Abschnitts trennt `<div class="part mx-…">`.
- **Ein Skript für viele Module:** `public/assets/mod-mecha.js` bedient alle
  Module im Technik-, Holz- und Messer-Design: Faltabschnitte, sortierbare Tabellen, Katalog-, Glossar- und
  Projektfilter, die Rechner (darunter der § 42a-Check, der
  Schärfwinkel-Rechner und der Querschnitt- und Spannungsfall-Rechner der
  Elektrotechnik) und die PID-Simulation sowie die LoRa-Rechner im
  Bereich Funk (Airtime, Antennenlänge).
  Jeder Baustein prüft zuerst, ob seine Elemente vorkommen.
- **Schaubilder, Balken und Regler** (Survival, Wetter, Pflanzen, Physik, Reinigen):
  `Tab.astro` baut Tabellen aus Daten, `Balken.astro` Balkendiagramme aus HTML und
  `Regler.astro` Rechner mit Schiebereglern. Die Formeln stehen in `src/lib/rechner.mjs`
  und laufen beim Build und im Browser, das Startergebnis steht also auch ohne JavaScript da.
  Ein SVG im Slot reagiert über `data-r` auf die Regler. Farben und Bewegung der
  Schaubilder liegen in `src/content/_wissen.css` und achten auf `prefers-reduced-motion`.
  Dazu `Wahl.astro` (wenn, dann, warum) für Entscheidungen und `Werte.astro` für zwei bis
  sechs große Zahlen. `_gross.css` setzt Schrift in Zeichnungen auf 14 und Regler auf 44 px.
- **Eignungstabellen für Vergleiche:** `src/components/Profiles.astro` rendert
  eine Tabelle mit einer Zeile je Kandidat: Punkte je Kriterium (1–5, höher =
  besser, Spalten sortierbar) und die drei Spalten *Stark / Schwach / Nimm es
  für*. Im Abschnitt importieren und `label`, `criteria`, `items` (`name`,
  `tag?`, `scores`, `pro`, `con`, `use`) sowie optional `note`/`labels`
  übergeben; abweichende Punktzahl bricht den Build.
  Im Einsatz für Motoren, Schrittmotortreiber, Fluidantriebe, Positionsgeber,
  Mikrocontroller-Familien, Bussysteme, Getriebebauarten, Funktechniken und
  FPV-Videosysteme. Design im Block PROFILE von `src/content/_mecha.css`.
- **Inhalte gehören ins HTML, nicht ins JavaScript.** Tabellen und Kataloge werden
  server-gerendert und im JS nur gefiltert und sortiert. Nur so landen sie im
  Pagefind-Index und funktionieren ohne JavaScript.

- **Schaltbilder und Kurven:** `Schaltung.astro` mit den Zeichen aus
  `src/lib/schaltzeichen.mjs`, Kurven rechnet `src/lib/kurve.mjs`. Regler mit
  Schaubild: `Regler.astro`, die Formeln stehen in `src/lib/rechner.mjs`.
- **Lange Listen als Daten:** Bauteil-Katalog, Glossar, Abkürzungen und Quellen
  liegen in `_*.mjs` neben der Seite, das HTML entsteht beim Build.

Neues Modul: Registry-Eintrag (mit `style` und `scripts`) + Content-Ordner. Bereich,
Suche und Rechnerliste ziehen automatisch nach.

## Arbeiten

```
npm install
npm run dev        # Dev-Server (ohne Volltextindex)
npm run build      # dist/ inkl. Pagefind-Index
npm run preview
```

**Suche:** Nur `dist` nach `npm run build` enthält Suchdaten und Volltextindex, im
Dev-Server bleibt sie leer.

**Keine externen Abhängigkeiten zur Laufzeit.** Auch die Schriften liegen auf
der eigenen Domain, es geht keine Anfrage an Google.

## Design-Skill

Unter `.claude/skills/impeccable/` liegt der Skill
[Impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0) für
Design-Reviews und Feinschliff mit Claude Code: `/impeccable critique`,
`/impeccable audit`, `/impeccable polish` usw. Der Detektor läuft gegen den
gebauten Stand, z. B.

```
npm run build && python3 -m http.server 4399 -d dist &
.claude/skills/impeccable/scripts/impeccable detect http://localhost:4399/index.html
```
