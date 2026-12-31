import Link from "next/link";
import { BookButton } from "@/components/booking/BookingProvider";
import { allItems, popularIds, type Duration } from "@/data/services";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { fill, formatMinutes, formatVnd } from "@/lib/format";
import { itemDesc, itemName } from "@/lib/localize";

/** Three lengths per treatment keep the list short; every length is in the booking sheet and on the price page. */
const PREFERRED = [60, 90, 30, 120];
const mainDurations = (all: Duration[]) =>
  PREFERRED.flatMap((min) => all.find((d) => d.min === min) ?? []).slice(0, 3).sort((a, b) => a.min - b.min);

export default function Popular({ locale, t }: { locale: Locale; t: Dictionary["popular"] }) {
  const all = allItems();
  const items = popularIds.flatMap((id) => all.find((i) => i.id === id) ?? []);
  const chip = "chip min-h-[56px] flex-col px-1 leading-tight";

  return (
    <section className="section" aria-labelledby="popular-title">
      <div className="container lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="popular-title" className="h2">{t.title}</h2>
          <p className="mt-3 text-soft">{t.subtitle}</p>
          <Link href={`/${locale}/services`} className="link mt-4 inline-flex min-h-[44px] items-center max-lg:hidden">
            {fill(t.all, { count: all.length })}
          </Link>
        </div>
        <div className="max-lg:mt-6">
          <ul className="divide-y divide-line border-y border-line">
            {items.map((item) => {
              const name = itemName(item, locale);
              const book = { serviceId: item.id, source: `home:${item.id}` };
              return (
                <li key={item.id} className="grid gap-3 py-5 md:grid-cols-[minmax(0,1fr)_324px] md:items-center md:gap-8">
                  <div>
                    <h3 className="h3">{name}</h3>
                    <p className="mt-1 line-clamp-3 text-[15px] leading-snug text-soft">{itemDesc(item, locale)}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {item.durations ? (
                      mainDurations(item.durations).map((d) => (
                        <BookButton
                          key={d.min}
                          {...book}
                          durationMin={d.min}
                          aria-label={`${formatMinutes(d.min, locale)} ${formatVnd(d.price, locale)}, ${name}`}
                          className={chip}
                        >
                          <span className="font-normal">{formatMinutes(d.min, locale)}</span>
                          <span className="price">{formatVnd(d.price, locale)}</span>
                        </BookButton>
                      ))
                    ) : (
                      <BookButton {...book} aria-label={`${formatVnd(item.flatPrice ?? 0, locale)}, ${name}`} className={chip}>
                        <span className="price">{formatVnd(item.flatPrice ?? 0, locale)}</span>
                      </BookButton>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <Link href={`/${locale}/services`} className="btn-line mt-6 w-full lg:hidden">
            {fill(t.all, { count: all.length })}
          </Link>
        </div>
      </div>
    </section>
  );
}
