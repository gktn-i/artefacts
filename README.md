# Artefakte

Ein Handbuch zum Nachschlagen: Elektronik, Werkstatt, Robotik, Holz, Küche und
Messer, Funk, Homelab, Foto, Draußen & Garten und Physik im Alltag. <https://bib.gktn.dev>

Gebaut mit [Astro](https://astro.build), Volltextsuche über [Pagefind](https://pagefind.app).
Jeder Push auf `main` baut und deployt automatisch (GitHub Actions → Pages).
Alle Module sind native Astro-Module — alle Inhalte werden server-gerendert,
damit die Volltextsuche sie findet und die Seiten auch ohne JavaScript
vollständig lesbar sind.

## Die Werkbank-Shell

Die UI ist als **ein zusammenhängender Hub** gebaut, nicht als Seiten-Stapel:

- **Navigations-Rail** (links, auf jeder Seite identisch), in zwei Zonen:
  *Bibliothek* — alle Hubs kompakt, Modullisten klappen auf Wunsch auf
  (auf Index- und Hub-Seiten ist der aktive Hub offen); *Modul* — auf
  Modulseiten ein abgesetztes Panel mit den Abschnitten des aktiven Moduls
  samt Gruppen und Überschriften-Subnav. Der aktive Eintrag wird beim Laden
  in den sichtbaren Bereich der Rail gescrollt. Auf Mobilgeräten wird die Rail
  zur Schublade: geschlossen unsichtbar und nicht per Tab erreichbar, offen
  sperrt sie den Rest der Seite (`inert`) und holt den Fokus zum aktiven Eintrag.
- **Topbar**: Brotkrumen (inkl. aktivem Abschnitt) + Suche.
- **Suchpalette (⌘K/Strg K oder `/`)**: Registry-Treffer sofort, Pagefind-Volltext
  nachgeladen. Ein Volltext-Treffer springt direkt an die Überschrift der
  Fundstelle (Modul › Abschnitt › Überschrift). Technisch ein natives `<dialog>`
  mit Combobox-Muster: Fokus bleibt im Fenster, Esc schließt, Screenreader lesen
  die Auswahl mit.
- **Verlauf wie bei echten Seiten:** Jeder Abschnittswechsel ist ein eigener
  Eintrag, Zurück führt zum vorigen Abschnitt an die alte Leseposition,
  Strg/⌘-Klick öffnet einen Abschnitt im neuen Tab.
- **404-Seite** in der Shell (`src/pages/404.astro`): GitHub Pages zeigt sie für
  jede unbekannte Adresse, mit Rail, Hubs und einer Suche nach den Wörtern der
  verlorenen Adresse.
- **Druck:** nur der Inhalt, immer hell, Faltkapitel aufgeklappt, Tabellen
  passen aufs Blatt.
- **Startseite** ist ein Schaltpult: Suche, Hub-Kacheln, Modulverzeichnis,
  letzte Aktualisierungen — kein Blockstapel.
- Links werden per Hover vorgeladen (`prefetch` in `astro.config.mjs`),
  Seitenwechsel fühlen sich wie Panelwechsel an.

Design-System: kühles, neutrales Slate (hell/dunkel folgt dem System),
Schrift **Archivo** (Display) · **IBM Plex Sans** (UI) · **IBM Plex Mono**
(Daten), selbst gehostet über Fontsource (eingebunden in `src/layouts/Base.astro`).
Alle Tokens liegen in `src/styles/app.css`.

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
src/pages/index.astro      Startseite (Schaltpult)
src/pages/[slug].astro     Hub-Panels + Modulseiten (URL bleibt <name>.html)
src/pages/[umzug].astro    baut aus redirects.json die Weiterleitungsseiten
src/pages/404.astro        404-Seite in der Shell
src/layouts/Base.astro     Werkbank-Shell (Rail + Topbar + Inhalt), Schriften, Meta
src/components/            Rail, Topbar, HubTiles, SectionBody (Überschriften-Anker),
                           CutsSection, Profiles (Eignungstabellen),
                           RateTable (Vergleichstabelle mit Segmentbalken, Filter, Suche)
src/lib/anchors.mjs        vergibt beim Build die IDs aller Überschriften (h2–h4)
src/content.config.ts      schaltet Astros Auto-Collections für src/content/ ab
src/styles/app.css         Design-Tokens, Shell, Palette, Dashboard, Panels,
                           Modul-Workspace, Content-System (.mx-sys)
src/content/_homelab.css   Codeblöcke, Balken und Checklisten der Homelab-Module (.mx-homelab)
src/components/Wahl.astro   Auswahlhilfe „wenn, dann“
src/components/Werte.astro  Zwei bis sechs große Zahlen
public/assets/mod-homelab.js  Homelab-Rechner: data-hl="raid|strom|usv|subnetz|poe|ki"
public/assets/mod-<id>.js  Funktions-JS einzelner Module (Rechner, Tabellen, Folds)
public/assets/palette.js   globale Suche (⌘K): Registry-Treffer + Pagefind-Volltext
```

Drei Ebenen: **Übersicht → Hub → Modul** — aber alle drei sind jederzeit über
die Rail erreichbar.

**Schnellzugriff nach Aufgabe.** Ein Hub kann in der Registry `tasks` tragen:
Aufgaben wie *Bauteil finden*, *Vorgehen nachschlagen*, *Rechnen* oder
*Begriff klären*, jede mit Direktlinks auf die passenden
Abschnitte quer durch die Module (auch in andere Hubs). Sie erscheinen als
Karten oben im Hub-Panel (`#t-<id>`), als aufklappbarer Block in der Rail auf
allen Seiten des Hubs und in der Suchpalette (Startansicht und als Treffer
vom Typ *aufgabe*, gefunden über `k`-Stichwörter). Man muss nicht mehr wissen,
in welchem Modul etwas liegt. Der Build prüft jeden Link gegen Modul und
Abschnitt.
Hubs: ⚡ Elektronik · 🔧 Werkstatt & 3D-Druck · 🤖 Robotik & Drohnen · 🪵 Holz · 🍳 Küche & Messer · 📡 Funk · 🖥️ Homelab · 📷 Foto · 🌲 Draußen & Garten · 🧲 Physik & Alltag · 📖 Nachschlagen.
Zusammen 42 Module mit 383 Abschnitten.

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
- **Shell liefert:** Rail mit Abschnitts-Navigation, Überschriften-Subnav mit
  Scrollspy, Hash-Router (`<name>.html#<hash>`, auch `#abschnitt--überschrift`
  und Alt-Anker über `alias`), Abschnitts-Pager, Verwandt-Leisten, Dark/Light.
- **Anker entstehen beim Build:** Die Abschnittsüberschrift trägt die ID des
  Abschnitts, jede h2–h4 darin `<abschnitt>--<slug>` (`src/lib/anchors.mjs`,
  gleiches Schema wie der Router). Nur so kennt Pagefind die Fundstellen.
- **Sprungleiste:** Ein leeres `<nav class="kb-jump"></nav>` im Abschnitt füllt
  `SectionBody` beim Build mit Links auf alle `h3.section-label` des Abschnitts
  (Kurzform vor „ · “). Im Einsatz in den Küchen-Basics.
- **Modul-Verhalten** (Rechner, sortierbare Tabellen, Filter, Faltabschnitte) liegt in
  `public/assets/mod-<id>.js` und wird über `scripts` in der Registry eingebunden,
  auch mehrere je Modul.
- **Modul-Design:** `_style.css` im Content-Ordner, alles unter `.mx-<id>` gescoped —
  kollidiert mit nichts. Kleine Module kommen ganz ohne aus (Content-System in app.css).
- **Gemeinsame Stylesheets über Modulgrenzen hinweg:** `style` in der Registry
  setzt die Klassen des Containers (`mx-mecha` für Technik, `mx-elektronik`,
  `mx-holz`, `mx-messer`, `mx-sys`). Die Stylesheets liegen einmal in
  `src/content/_mecha.css`, `_elektronik.css`, `_holz.css` und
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

Neues Modul: Registry-Eintrag (mit `style` und `scripts`) + Content-Ordner. Rail, Verzeichnis, Hub-Panel,
Brotkrumen, Suche und Verwandt-Links ziehen automatisch nach.

## Arbeiten

```
npm install
npm run dev        # Dev-Server (ohne Volltextindex)
npm run build      # dist/ inkl. Pagefind-Index
npm run preview
```

**Suche (⌘K):** Registry-Treffer (Hubs/Module/Abschnitte) sofort, Volltext aus dem
Pagefind-Index nachgeladen. Nur `dist` nach `npm run build` enthält den Index.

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
