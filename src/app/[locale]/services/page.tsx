import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryNav from "@/components/services/CategoryNav";
import PriceList from "@/components/services/PriceList";
import PrintedMenu from "@/components/services/PrintedMenu";
import { serviceCategories } from "@/data/services";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { categoryName } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale, "services") : {};
}

export default async function ServicesPage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { servicesPage: t, offer, common } = getDictionary(locale);

  return (
    <>
      <div className="bg-sun">
        <div className="container py-5 md:flex md:items-end md:justify-between md:gap-12 md:py-10">
          <div>
            <h1 className="h1">{t.title}</h1>
            <p className="mt-1 leading-normal">{t.subtitle}</p>
          </div>
          <p className="mt-3 max-w-md border-t border-ink/25 pt-3 text-base leading-normal md:mt-0 md:border-0 md:pt-0">
            <strong className="block text-lg font-extrabold leading-tight">{offer.title}</strong>
            {offer.body}
          </p>
        </div>
      </div>

      {/* The navigation sticks as long as this wrapper is on screen */}
      <div>
        <CategoryNav label={t.categories} items={serviceCategories.map((c) => ({ id: c.id, name: categoryName(c, locale) }))} />
        <PriceList locale={locale} t={t} book={common.book} />
      </div>

      <PrintedMenu t={t} close={common.close} />
    </>
  );
}
