import type { Locale } from "./config";
import { en, type Dictionary } from "./en";
import { vi } from "./vi";
import { de } from "./de";
import { fr } from "./fr";
import { es } from "./es";

const dictionaries: Record<Locale, Dictionary> = { en, vi, de, fr, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

export type { Dictionary };
