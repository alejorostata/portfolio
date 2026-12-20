'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Locale, SUPPORTED_LANGUAGES, LanguageOption } from '@/types/i18n';
import { translations } from '@/data/translations';
import { LANGUAGE_KEY, isLocale } from '@/lib/locale';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (path: string) => string;
  languages: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// proxy.ts reads the cookie, so the next visit is served in this language from the start
const rememberLocale = (locale: Locale) => {
  document.cookie = `${LANGUAGE_KEY}=${locale}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem(LANGUAGE_KEY, locale);
  } catch {
    // Ignore storage write errors
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode; initialLocale: Locale }> = ({
  children,
  initialLocale,
}) => {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = (newLocale: Locale) => {
    if (!isLocale(newLocale)) return;
    setLocaleState(newLocale);
    document.documentElement.lang = newLocale;
    document.title = translations[newLocale].seo.title;
    rememberLocale(newLocale);
  };

  // Choices saved before the cookie existed are only in localStorage; carry them over once
  useEffect(() => {
    if (document.cookie.includes(`${LANGUAGE_KEY}=`)) return;
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      if (isLocale(saved)) setLocale(saved);
    } catch {
      // Ignore storage read errors
    }
  }, []);

  // Dot-notated getter helper with fallback to English
  const t = (path: string): string => {
    const keys = path.split('.');
    
    // 1. Try active locale
    let current: any = translations[locale];
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        current = undefined;
        break;
      }
    }

    if (typeof current === 'string') return current;

    // 2. Fallback to English
    let fallback: any = translations.en;
    for (const key of keys) {
      if (fallback && typeof fallback === 'object' && key in fallback) {
        fallback = fallback[key];
      } else {
        fallback = undefined;
        break;
      }
    }

    if (typeof fallback === 'string') return fallback;

    // 3. Return key as last resort
    return path;
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t,
        languages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
