import { useEffect } from "react";

const LANGS = new Set(["fr", "en", "es", "it", "pt", "de", "ar", "hi", "zh"]);

// Pose data-indice-defilement="<langue>" sur le conteneur d'un tableau plus large que l'écran ;
// le texte « Faites glisser → » vient du CSS (index.css). Les tableaux arrivent après le chargement
// différé des pages : on revérifie à chaque ajout dans le DOM (2026-12-01).
export function TableScrollHint() {
  useEffect(() => {
    let timer: number | undefined;
    const mark = () => {
      const code = document.documentElement.lang.slice(0, 2);
      const lang = LANGS.has(code) ? code : "en";
      for (const table of document.querySelectorAll("table")) {
        const box = table.parentElement;
        if (!box || !/(auto|scroll)/.test(getComputedStyle(box).overflowX)) continue;
        if (table.scrollWidth > box.clientWidth + 8) box.setAttribute("data-indice-defilement", lang);
        else box.removeAttribute("data-indice-defilement");
      }
    };
    const later = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(mark, 150);
    };
    const observer = new MutationObserver(later); // childList seulement : poser l'attribut ne relance pas
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", later);
    later();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", later);
      window.clearTimeout(timer);
    };
  }, []);
  return null;
}
