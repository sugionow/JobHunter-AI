"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      aria-label={t.common.language}
      className="language-toggle-shell"
    >
      <button
        className={`lang-btn ${lang === "id" ? "lang-btn-active" : ""}`}
        type="button"
        onClick={() => setLang("id")}
      >
        ID
      </button>
      <button
        className={`lang-btn ${lang === "en" ? "lang-btn-active" : ""}`}
        type="button"
        onClick={() => setLang("en")}
      >
        EN
      </button>
    </div>
  );
}
