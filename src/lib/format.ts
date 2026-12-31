import { site } from "@/data/site";
import { intlLocale, type Locale } from "@/i18n/config";

/** 300 (thousands of VND) -> "300,000₫" (grouping follows the locale). */
export function formatVnd(thousands: number, locale: Locale = "en"): string {
  return `${new Intl.NumberFormat(intlLocale[locale]).format(Math.round(thousands * 1000))}₫`;
}

/** 90 -> "90 min" / "90 phút" */
export function formatMinutes(min: number, locale: Locale): string {
  return locale === "vi" ? `${min} phút` : `${min} min`;
}

/** Fill {placeholders}: fill("Hi {name}", { name: "Ana" }) */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}

/** Google rating and review count in the locale's number style: 4.9 / 2,900+ (en), 4,9 / 2.900+ (de, vi). */
export function ratingText(locale: Locale): { rating: string; count: string } {
  const nf = new Intl.NumberFormat(intlLocale[locale], { useGrouping: "always" } as Intl.NumberFormatOptions);
  return { rating: nf.format(site.rating), count: `${nf.format(site.reviewCount)}+` };
}
