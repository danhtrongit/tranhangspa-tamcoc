import type { Locale } from "@/i18n/config";
import type { ServiceCategory, ServiceItem } from "@/data/services";
import { serviceTranslations } from "@/data/services.i18n";

const pick = (v: { en: string; vi: string }, locale: Locale) => (locale === "vi" ? v.vi : v.en);

export function itemName(item: ServiceItem, locale: Locale): string {
  return serviceTranslations[locale]?.[item.id]?.name ?? pick(item.name, locale);
}
export function itemDesc(item: ServiceItem, locale: Locale): string | undefined {
  return serviceTranslations[locale]?.[item.id]?.desc ?? (item.desc && pick(item.desc, locale));
}
export function categoryName(cat: ServiceCategory, locale: Locale): string {
  return serviceTranslations[locale]?.[cat.id]?.name ?? pick(cat.name, locale);
}
