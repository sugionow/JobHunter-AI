"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  getTranslations,
  resolveLanguage,
  type Language,
} from "@/lib/i18n/translations";

type TranslationShape = ReturnType<typeof getTranslations>;

type LanguageContextValue = {
  lang: Language;
  setLang: (language: Language) => void;
  t: TranslationShape;
};

const STORAGE_KEY = "jobhunter-ai-language";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return "id";
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);

  if (stored === "id" || stored === "en") {
    return stored;
  }

  return resolveLanguage(window.navigator.language);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  const t = useMemo(() => getTranslations(lang), [lang]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    document.title = t.metaTitle;

    let descriptionTag = document.querySelector('meta[name="description"]');

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute("content", t.metaDescription);
  }, [lang, t.metaDescription, t.metaTitle]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
    }),
    [lang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }

  return context;
}
