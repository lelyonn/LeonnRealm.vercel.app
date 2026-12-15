import { useCallback, useEffect, useState } from "react";
import type { Language } from "../types";

const STORAGE_KEY = "portfolio-lang";

function getInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang")?.toLowerCase();
    if (urlLang === "id" || urlLang === "en") return urlLang;

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // Ignore storage/URL access errors
  }
  return "id";
}

export function useLanguage() {
  const [lang, setLangState] = useState<Language>(() => getInitialLanguage());

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", next);
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      }
    } catch {
      // Ignore URL update errors
    }
  }, []);

  return { lang, setLang };
}
