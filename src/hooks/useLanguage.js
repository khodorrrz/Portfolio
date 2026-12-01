import { useCallback, useEffect, useState } from "react";
import { LANG_CYCLE } from "../data/i18n.js";

export function useLanguage() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("khodor-lang");
    return saved && LANG_CYCLE.includes(saved) ? saved : "en";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("khodor-lang", lang);
  }, [lang]);

  const cycleLanguage = useCallback(() => {
    setLang((currentLang) => {
      const nextIndex = LANG_CYCLE.indexOf(currentLang) + 1;
      return LANG_CYCLE[nextIndex % LANG_CYCLE.length];
    });
  }, []);

  return { lang, cycleLanguage };
}
