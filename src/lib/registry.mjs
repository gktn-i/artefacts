/* ============================================================================
   Registry-Ableitungen für die Astro-Seiten (Server-seitig).
   Die Daten liegen in src/data/registry.json — hier nur die Sichten darauf.
   ========================================================================== */
import raw from "../data/registry.json";
import kurz from "../data/kurz.json";
import szenarien from "../data/faelle.json";

/* Klonen, bevor Rückverweise (mod.hub, mod.area) entstehen — der Endpoint
   serialisiert dasselbe JSON-Modul und darf keine Zyklen sehen. */
export const hubs = structuredClone(raw).hubs;

/* Titel für die Oberfläche: „Start & Ablauf“ heißt überall „Überblick“,
   Gedankenstriche in Titeln werden zu Kommas. */
const titel = (t) => (/^(Start\b|Überblick)/.test(t) ? "Überblick" : t).replace(/\s+[–—]\s+/g, ", ");

/* Flache Modulliste; jedes Modul kennt Hub und Bereich. */
export const modules = [];
for (const hub of hubs) {
  hub.tab ||= hub.name; /* kurzer Name für die Reiter */
  for (const area of hub.areas) {
    for (const mod of area.modules) {
      mod.hub = hub;
      mod.area = area;
      mod.name = titel(mod.name);
      /* Eine Zeile unter dem Themennamen. Fehlt sie, tun es die Stichwörter. */
      mod.kurz = kurz[mod.id] || (mod.tags || []).slice(0, 4).join(", ");
      for (const s of mod.sections) s.t = titel(s.t);
      modules.push(mod);
    }
  }
  hub.modules = hub.areas.flatMap((a) => a.modules);
}

/* Reihenfolge in der Oberfläche: alphabetisch, Nachschlagen zuletzt. Kein
   Bereich steht vorn, weil er wichtiger wäre. */
export const bereiche = [...hubs].sort((a, b) =>
  (a.id === "nachschlagen") - (b.id === "nachschlagen") || a.name.localeCompare(b.name, "de"));

/* „Werkstatt, Mechatronik … und Funk" — für Texte, die alle Hubs aufzählen,
   damit ein neuer Hub dort nicht vergessen wird. */
export const hubNames = bereiche.map((h) => h.name).join(", ").replace(/, ([^,]*)$/, " und $1");

const byId = new Map(modules.map((m) => [m.id, m]));
export const moduleById = (id) => byId.get(id) || null;
export const hubById = (id) => hubs.find((h) => h.id === id) || null;

/* Verweise auf verwandte Module müssen stimmen. */
for (const m of modules) {
  for (const r of m.related || []) {
    if (!byId.has(r)) throw new Error(`registry: related "${r}" in "${m.id}" existiert nicht`);
  }
}

/* Ein Hub kann `tasks` tragen: Aufgaben („Bauteil finden“ …) mit Stichwörtern
   und Links auf die passenden Abschnitte. Die Suche nutzt sie als Synonyme. Jeder Link {m, h, t?} wird hier gegen die Registry geprüft und zu
   {href, label, mod, cross} aufgelöst; ein Tippfehler bricht den Build. */
for (const hub of hubs) {
  hub.tasks = (hub.tasks || []).map((task) => ({
    ...task,
    items: task.links.map((l) => {
      const mod = byId.get(l.m);
      if (!mod) throw new Error(`registry: tasks/${hub.id}/${task.id} → Modul "${l.m}" existiert nicht`);
      const sec = mod.sections.find((s) => s.h === l.h);
      if (!sec) throw new Error(`registry: tasks/${hub.id}/${task.id} → Abschnitt "${l.m}#${l.h}" existiert nicht`);
      return { href: `${mod.file}#${sec.h}`, label: l.t || sec.t, mod, cross: mod.hub.id !== hub.id };
    }),
  }));
}

/* Szenarien je Hub: eine Lage aus dem Alltag und die Antwort in zwei bis vier
   kurzen Sätzen, die für sich stehen. Neben jedem Satz steht die Seite, die ihn
   belegt. Sie wird geprüft, aber nicht verlinkt. Zu sehen ist nur der eine Link `mehr`. */
for (const id of Object.keys(szenarien)) if (!hubById(id)) throw new Error(`faelle.json: Bereich "${id}" existiert nicht`);
for (const hub of hubs) {
  const da = new Set();
  hub.faelle = (szenarien[hub.id] || []).map((f) => {
    if (da.has(f.id)) throw new Error(`faelle.json: ${hub.id}/${f.id} gibt es doppelt`);
    da.add(f.id);
    const seite = (ziel) => {
      const [m, h] = (ziel || "").split("#");
      const mod = byId.get(m), sec = mod?.sections.find((s) => s.h === h);
      if (!sec) throw new Error(`faelle.json: ${hub.id}/${f.id} → "${ziel}" existiert nicht`);
      return { href: `${mod.file}#${h}`, name: sec.t === "Überblick" ? mod.name : sec.t };
    };
    for (const [, beleg] of f.s) seite(beleg);
    return { ...f, saetze: f.s.map(([text]) => text), mehr: seite(f.mehr) };
  });
}
