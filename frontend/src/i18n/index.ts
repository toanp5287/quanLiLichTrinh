import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import vi from "./locales/vi.json";
import en from "./locales/en.json";

export const APP_LANGUAGE_STORAGE_KEY = "app_language";

export type SupportedLanguage = "vi" | "en" | "ja" | "ko" | "zh";

export const SUPPORTED_LANGUAGES: { code: SupportedLanguage; label: string }[] = [
  { code: "vi", label: "Tiếng Việt" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "zh", label: "中文" },
];

const SUPPORTED_SET = new Set<string>(SUPPORTED_LANGUAGES.map((l) => l.code));

export function normalizeLanguage(raw?: string | null): SupportedLanguage {
  const base = raw?.trim().toLowerCase().split("-")[0];
  if (base && SUPPORTED_SET.has(base)) {
    return base as SupportedLanguage;
  }
  return "en";
}

const localeModules = import.meta.glob<{ default: Record<string, unknown> }>("./locales/*.json");

async function loadLocaleBundle(lang: SupportedLanguage): Promise<void> {
  if (i18n.hasResourceBundle(lang, "translation")) {
    return;
  }
  const loader = localeModules[`./locales/${lang}.json`];
  if (!loader) {
    return;
  }
  const mod = await loader();
  const bundle = mod?.default ?? mod;
  i18n.addResourceBundle(lang, "translation", bundle, true, true);
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      vi: { translation: vi },
      en: { translation: en },
    },
    fallbackLng: "en",
    supportedLngs: SUPPORTED_LANGUAGES.map((l) => l.code),
    load: "languageOnly",
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: APP_LANGUAGE_STORAGE_KEY,
      caches: ["localStorage"],
    },
    interpolation: {
      escapeValue: false,
    },
  });

const initialLang = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
if (typeof document !== "undefined") {
  document.documentElement.lang = initialLang;
}
if (!i18n.hasResourceBundle(initialLang, "translation")) {
  void loadLocaleBundle(initialLang).then(() => i18n.changeLanguage(initialLang));
}

export async function changeAppLanguage(lang: string): Promise<SupportedLanguage> {
  const normalized = normalizeLanguage(lang);
  await loadLocaleBundle(normalized);
  await i18n.changeLanguage(normalized);
  if (typeof window !== "undefined") {
    localStorage.setItem(APP_LANGUAGE_STORAGE_KEY, normalized);
  }
  if (typeof document !== "undefined") {
    document.documentElement.lang = normalized;
  }
  return normalized;
}

export default i18n;
