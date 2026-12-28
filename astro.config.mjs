import { defineConfig } from "astro/config";
import suche from "./src/build/suche.mjs";
import lesbar from "./src/build/lesbar.mjs";

export default defineConfig({
  site: "https://bib.gktn.dev",
  // `file` erzeugt koch-basics.html statt koch-basics/index.html,
  // damit bleiben alle bisherigen URLs exakt gültig.
  build: { format: "file" },
  // Links werden beim Überfahren vorgeladen, der Wechsel wirkt sofort.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [suche()],
  vite: { css: { postcss: { plugins: [lesbar()] } } },
});
