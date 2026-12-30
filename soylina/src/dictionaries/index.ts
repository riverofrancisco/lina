import es from "@/dictionaries/es.json";
import en from "@/dictionaries/en.json";

export type Dictionary = typeof es;
export type Locale = "es" | "en";

export const DEFAULT_LOCALE: Locale = "es";

const dictionaries: Record<Locale, Dictionary> = {
  es,
  en: en satisfies Dictionary,
};

export function isSupportedLocale(value: string): value is Locale {
  return value in dictionaries;
}

export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}
