"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "@/data/translations";

const LanguageContext = createContext(null);
const LANG_STORAGE_KEY = "birbir_lang_v1";

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("uz");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "uz" || saved === "ru") {
        setLang(saved);
      }
    } catch {}
  }, []);

  const changeLanguage = (newLang) => {
    if (newLang !== "uz" && newLang !== "ru") return;
    setLang(newLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, newLang);
    } catch {}
  };

  const t = translations[lang] || translations.uz;

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
