import HashLink from "@/components/layout/HashLink";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BookButton } from "@/components/booking/BookingProvider";
import OpenStatus from "@/components/home/OpenStatus";
import { clock } from "@/components/layout/clock";
import { allItems } from "@/data/services";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { fill, formatMinutes, formatVnd, ratingText } from "@/lib/format";
import { itemName } from "@/lib/localize";

/** Two typical prices, so the price question is answered on the first screen. */
const PEEK = [
  { id: "foot-oil", min: 30 },
  { id: "vietnamese-massage", min: 60 },
];

export default function Hero({ locale, t, common }: { locale: Locale; t: Dictionary["hero"]; common: Dictionary["common"] }) {
  const hours = { open: clock(site.hours.open), close: clock(site.hours.close) };
  const items = allItems();
  const peek = PEEK.flatMap(({ id, min }) => {
    const item = items.find((i) => i.id === id);
    const price = item?.durations?.find((d) => d.min === min)?.price;
    return item && price ? [{ id, min, price, name: itemName(item, locale) }] : [];
  });

  return (
    <section className="bg-sun md:grid md:grid-cols-2">
      <div className="px-5 pb-6 pt-4 md:w-full md:max-w-[570px] md:justify-self-end md:py-12 md:pr-8 lg:py-16 lg:pr-14">
        <h1 className="h1 max-[380px]:text-[2rem] max-[350px]:text-[1.75rem] md:max-lg:text-[2.5rem]">{t.title}</h1>
        <p className="mt-2 max-w-lg leading-snug max-sm:text-base max-sm:leading-snug sm:mt-3 sm:text-lg lg:mt-5">{t.subtitle}</p>

        <div className="mt-1 sm:mt-3 lg:mt-5">
          <HashLink href="#reviews" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold leading-snug underline min-[380px]:text-[17px] underline-offset-4">
            <Star aria-hidden="true" className="h-5 w-5 shrink-0 fill-ink" />
            {fill(t.ratingLink, ratingText(locale))}
          </HashLink>
          <OpenStatus
            daily={fill(common.openDaily, hours)}
            open={fill(common.openNow, hours)}
            closed={fill(common.closedNow, hours)}
          />
        </div>

        <div className="mt-3 grid max-w-lg grid-cols-2 sm:mt-4 gap-3 lg:mt-7">
          <BookButton source="hero" className="btn-book min-h-[52px] px-3 text-center leading-tight">{t.book}</BookButton>
          <Link href={`/${locale}/services`} className="btn-line min-h-[52px] px-3 text-center leading-tight">{t.seePrices}</Link>
        </div>

        <ul className="mt-4 max-w-lg divide-y divide-ink/25 border-y border-ink/25 lg:mt-8">
          {peek.map((p) => (
            <li key={p.id}>
              <BookButton
                serviceId={p.id}
                durationMin={p.min}
                source={`hero:${p.id}`}
                className="grid min-h-[44px] grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2.5 py-1.5 text-[15px] leading-tight hover:underline sm:gap-6 sm:text-[17px]"
              >
                <span>{p.name}</span>
                <span className="whitespace-nowrap">{formatMinutes(p.min, locale)}</span>
                <span className="price">{formatVnd(p.price, locale)}</span>
              </BookButton>
            </li>
          ))}
        </ul>
        <p className="mt-3 max-md:hidden">{t.walkIn}</p>
      </div>
      <div className="relative aspect-[5/4] sm:max-md:aspect-[16/9] md:aspect-auto lg:min-h-[620px]">
        <Image
          src="/images/photos/foot-soak.webp"
          alt={t.imageAlt}
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[50%_62%]"
        />
      </div>
    </section>
  );
}
