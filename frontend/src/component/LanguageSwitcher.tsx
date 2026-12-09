import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import axiosClient from "../api/axiosClient";
import { changeAppLanguage, normalizeLanguage, SUPPORTED_LANGUAGES } from "../i18n";

const LANG_SHORT: Record<string, string> = {
  vi: "VI",
  en: "EN",
  ja: "JA",
  ko: "KO",
  zh: "ZH",
};

type LanguageSwitcherProps = {
  variant?: "sidebar" | "floating";
  className?: string;
};

function LanguageSwitcher({ variant = "sidebar", className = "" }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const current = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
  const currentLabel = LANG_SHORT[current] || current.toUpperCase();

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (event: MouseEvent) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open]);

  const handleSelect = async (code: string) => {
    setOpen(false);
    const normalized = await changeAppLanguage(code);
    try {
      const token = localStorage.getItem("accessToken");
      if (token) {
        await axiosClient.patch("/api/users/language", { language: normalized });
      }
    } catch {
      // Ignore sync errors (e.g. not logged in / offline) to keep UI responsive.
    }
  };

  return (
    <div
      ref={rootRef}
      className={`lang-switcher lang-switcher-${variant} ${className}`.trim()}
    >
      <button
        type="button"
        className="lang-switcher-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("settings.languageLabel")}
        onClick={() => setOpen((v) => !v)}
      >
        <svg
          className="lang-switcher-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z" />
        </svg>
        <span className="lang-switcher-code">{currentLabel}</span>
        <svg
          className={`lang-switcher-caret ${open ? "is-open" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="lang-switcher-menu" role="listbox" aria-label={t("settings.languageLabel")}>
          {SUPPORTED_LANGUAGES.map((lang) => {
            const active = lang.code === current;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={active}
                className={`lang-switcher-option ${active ? "is-active" : ""}`}
                onClick={() => void handleSelect(lang.code)}
              >
                <span className="lang-switcher-option-code">{LANG_SHORT[lang.code] ?? lang.code.toUpperCase()}</span>
                <span className="lang-switcher-option-label">{lang.label}</span>
                {active && (
                  <svg className="lang-switcher-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
