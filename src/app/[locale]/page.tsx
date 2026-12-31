import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Faq from "@/components/home/Faq";
import FindUs from "@/components/home/FindUs";
import Gallery from "@/components/home/Gallery";
import Hero from "@/components/home/Hero";
import OfferStrip from "@/components/home/OfferStrip";
import Popular from "@/components/home/Popular";
import Reviews from "@/components/home/Reviews";
import Visit from "@/components/home/Visit";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { businessJsonLd, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale, "home") : {};
}

export default async function HomePage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd(locale)).replace(/</g, "\\u003c") }}
      />
      <Hero locale={locale} t={dict.hero} common={dict.common} />
      <OfferStrip t={dict.offer} common={dict.common} />
      <Popular locale={locale} t={dict.popular} />
      <Reviews locale={locale} t={dict.reviews} />
      <Visit t={dict.visit} photoAlt={dict.gallery.items.lounge} />
      <Gallery t={dict.gallery} />
      <FindUs locale={locale} t={dict.findUs} common={dict.common} photoAlt={dict.gallery.items.storefront} />
      <Faq t={dict.faq} />
    </>
  );
}
