import React, { useState, useEffect } from "react";
import { LanguageContext } from "./LanguageContextInstance";
import { Language } from "./types";

const STORAGE_KEY = "portfolio_lang";

// Browsers that block site data throw on any localStorage access.
const readSavedLang = (): Language | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "th" || saved === "en" ? saved : null;
  } catch {
    return null;
  }
};

const saveLang = (lang: Language) => {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>(() => {
    return readSavedLang() ?? "en";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    saveLang(newLang);
  };

  const toggleLang = () => {
    setLang(lang === "th" ? "en" : "th");
  };

  const t = (thText: string, enText: string) => {
    return lang === "th" ? thText : enText;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

/* eslint-disable react-refresh/only-export-components */
export { useLanguage } from "./useLanguage";
export * from "./types";
