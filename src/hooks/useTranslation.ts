import { translations, Locale, Translations } from "@/data/translations";

export function useTranslation(locale: Locale = "en") {
  const t: Translations = translations[locale] || translations.en;
  return { t };
}
