import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { pageLanguages, pageUrl, type PageKey } from "@/lib/seo";

const pages: PageKey[] = ["home", "services", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    locales.map((locale) => ({ url: pageUrl(locale, page), alternates: { languages: pageLanguages(page) } })),
  );
}
