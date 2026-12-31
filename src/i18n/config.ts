export const locales = ["en", "vi", "de", "fr", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
};

/** Intl locale used for dates and open-graph. */
export const intlLocale: Record<Locale, string> = {
  en: "en-GB",
  vi: "vi-VN",
  de: "de-DE",
  fr: "fr-FR",
  es: "es-ES",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
