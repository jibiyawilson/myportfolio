import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, TRANSLATIONS, TranslationDictionary } from '../data/churchData';

interface LanguageContextValue {
  lang: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function safeGetStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key: string, val: string): void {
  try {
    localStorage.setItem(key, val);
  } catch {
    // ignore storage errors
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = safeGetStorage('bethlehem_lang');
    return saved === 'en' ? 'en' : 'ml';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    safeSetStorage('bethlehem_lang', lang);
  }, [lang]);

  const setLanguage = (nextLang: Language) => {
    setLang(nextLang === 'en' ? 'en' : 'ml');
  };

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

