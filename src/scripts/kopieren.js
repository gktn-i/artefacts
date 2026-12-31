/* Knopf „Kopieren“ über jedem Codeblock. Ohne JavaScript fehlt er einfach. */
import { $$ } from "./gemeinsam.js";

$$("#blatt pre").forEach((pre) => {
  const k = document.createElement("button");
  k.type = "button";
  k.className = "kopieren";
  k.textContent = "Kopieren";
  k.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent.trimEnd() + "\n");
      k.textContent = "Kopiert";
    } catch {
      /* Zwischenablage gesperrt: Text markieren, dann geht es von Hand */
      getSelection().selectAllChildren(pre);
      k.textContent = "Markiert";
    }
    setTimeout(() => (k.textContent = "Kopieren"), 1600);
  });
  pre.before(k);
});
