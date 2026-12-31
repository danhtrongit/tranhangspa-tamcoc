import type { Metadata } from "next";
import { defaultLocale, intlLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { allItems, popularIds } from "@/data/services";
import { site } from "@/data/site";
import { itemName } from "@/lib/localize";

export type PageKey = "home" | "services" | "privacy";
export const pagePaths: Record<PageKey, string> = { home: "", services: "/services", privacy: "/privacy" };

/** 1200x630, made from the real lounge photo. Regenerate it if the rating changes. */
const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg" };

export const pageUrl = (locale: Locale, page: PageKey) => `${site.domain}/${locale}${pagePaths[page]}`;

/** hreflang map for one page: every language plus x-default. */
export function pageLanguages(page: PageKey): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, pageUrl(l, page)])),
    "x-default": pageUrl(defaultLocale, page),
  };
}

const ogLocale = (locale: Locale) => intlLocale[locale].replace("-", "_");

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const { title, description } = getDictionary(locale).meta[page];
  const url = pageUrl(locale, page);
  const images = [{ ...OG_IMAGE, alt: site.fullName }];
  return {
    metadataBase: new URL(site.domain),
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: pageLanguages(page) },
    openGraph: {
      type: "website",
      siteName: locale === "vi" ? site.nameVi : site.name,
      title,
      description,
      url,
      locale: ogLocale(locale),
      alternateLocale: locales.filter((l) => l !== locale).map(ogLocale),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/**
 * schema.org data for the home page. No rating or review markup on purpose: Google does not
 * show stars for reviews a local business publishes about itself, and may treat it as spam.
 */
export function businessJsonLd(locale: Locale): object {
  const items = allItems();
  const prices = items.flatMap((i) =>
    i.durations?.map((d) => d.price) ?? i.priceRange ?? (i.flatPrice ? [i.flatPrice] : []),
  );
  const vnd = (thousands: number) => (thousands * 1000).toLocaleString("en-US");
  const popular = popularIds.flatMap((id) => items.find((i) => i.id === id) ?? []);

  return {
    "@context": "https://schema.org",
    "@type": ["DaySpa", "NailSalon"],
    "@id": `${site.domain}/#business`,
    name: site.fullName,
    alternateName: [site.name, site.nameVi],
    url: pageUrl(locale, "home"),
    image: ["lounge", "storefront", "foot-room"].map((n) => `${site.domain}/images/photos/${n}.webp`),
    logo: `${site.domain}/icon-512.png`,
    telephone: `+${site.phoneIntl}`,
    email: site.email,
    priceRange: `${vnd(Math.min(...prices))}–${vnd(Math.max(...prices))} VND`,
    currenciesAccepted: "VND",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Doi 2, Van Lam, Tam Coc",
      addressLocality: "Nam Hoa Lu",
      addressRegion: "Ninh Binh",
      addressCountry: "VN",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: site.hours.open,
      closes: site.hours.close,
    },
    sameAs: Object.values(site.social),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: getDictionary(locale).servicesPage.title,
      url: pageUrl(locale, "services"),
      itemListElement: popular.flatMap((item) =>
        (item.durations ?? [{ min: 0, price: item.flatPrice ?? 0 }])
          .filter((d) => d.price > 0)
          .map((d) => ({
            "@type": "Offer",
            price: d.price * 1000,
            priceCurrency: "VND",
            itemOffered: {
              "@type": "Service",
              name: d.min ? `${itemName(item, locale)}, ${d.min} min` : itemName(item, locale),
            },
          })),
      ),
    },
  };
}
