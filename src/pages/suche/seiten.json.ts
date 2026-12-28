/* Verzeichnis für die Suche: Bereiche, Themen, Seiten. src/build/suche.mjs
   ergänzt nach dem Build Überschriften und Rechner aus den fertigen Seiten. */
import type { APIRoute } from "astro";
import { bereiche, hubs } from "../../lib/registry.mjs";

/* Stichwörter der Aufgaben (hub.tasks) helfen den Seiten, auf die sie zeigen. */
const worte: Record<string, string> = {};
for (const h of hubs) for (const t of h.tasks) for (const i of t.items) worte[i.href] = `${worte[i.href] || ""} ${t.t} ${i.label} ${t.k || ""}`.trim();

export const GET: APIRoute = () =>
  new Response(JSON.stringify({
    themen: bereiche.flatMap((h) => h.modules.map((m) => ({
      id: m.id, b: h.id, bn: h.name, n: m.name, f: m.file, k: m.kurz, w: (m.tags || []).join(" "),
      s: m.sections.map((s) => [s.h, s.t, "", worte[`${m.file}#${s.h}`] || ""]),
    }))),
    /* [Titel, Stichwörter, Sätze, Adresse, Bereich, Name] */
    faelle: bereiche.flatMap((h) => h.faelle.map((f) => [f.t, f.k, f.schritte.map((s) => s.text).join(" "), `${h.file}#fall-${f.id}`, h.id, h.name])),
    rechner: [],
  }), { headers: { "Content-Type": "application/json; charset=utf-8" } });
