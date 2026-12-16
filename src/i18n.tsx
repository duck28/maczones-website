import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "de";

const STORAGE_KEY = "zonesmith.lang";

function detectInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "de" || saved === "en") return saved;
  } catch {
    // Ignore storage errors in locked-down browsers.
  }
  const browser = navigator.language.toLowerCase();
  return browser.startsWith("de") ? "de" : "en";
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always initialize to "en" so SSR output stays deterministic; client hydrates & syncs cleanly.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const initial = detectInitialLang();
    setLangState(initial);
    document.documentElement.lang = initial;
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      document.documentElement.lang = next;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors.
      }
    }
  };

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export function useCopy<T>(copy: Record<Lang, T>): T {
  const { lang } = useLanguage();
  return copy[lang];
}
