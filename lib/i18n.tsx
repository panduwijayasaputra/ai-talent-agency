"use client";

// Lightweight key-based i18n (spec §9) — two locales, no framework.
// `d` is the fully-typed active dictionary; components read d.section.key.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import id from "@/locales/id";
import en from "@/locales/en";

export type Lang = "id" | "en";
export type Dictionary = typeof id;

const dictionaries: Record<Lang, Dictionary> = { id, en };
const STORAGE_KEY = "kurasi-lang";

const I18nContext = createContext<{
  lang: Lang;
  d: Dictionary;
  setLang: (l: Lang) => void;
}>({ lang: "id", d: id, setLang: () => {} });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "id") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(STORAGE_KEY, l);
  }, []);

  return (
    <I18nContext.Provider value={{ lang, d: dictionaries[lang], setLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
