import { BookButton } from "@/components/booking/BookingProvider";
import { serviceCategories, type ServiceItem } from "@/data/services";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { formatMinutes, formatVnd } from "@/lib/format";
import { categoryName, itemDesc, itemName } from "@/lib/localize";

type T = Dictionary["servicesPage"];

/** Old anchors that Google Ads links still use. */
const ALIASES: Record<string, string> = { "nails-hair": "nails", "hair-wash": "head" };
const anchorOffset = "scroll-mt-9 lg:scroll-mt-14"; // on top of the page's scroll-padding: clears header + category row

export default function PriceList({ locale, t, book }: { locale: Locale; t: T; book: string }) {
  return (
    <div className="container pb-12 md:pb-16">
      {serviceCategories.map((category) => {
        const onlyRows = category.items.every((i) => !i.durations);
        return (
          <section key={category.id} id={category.id} aria-labelledby={`${category.id}-title`} className={`relative pt-10 md:pt-14 ${anchorOffset}`}>
            {ALIASES[category.id] && <span id={ALIASES[category.id]} className={`absolute top-0 ${anchorOffset}`} />}
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-ink pb-2.5">
              <h2 id={`${category.id}-title`} className="text-2xl sm:text-3xl">{categoryName(category, locale)}</h2>
              <p className="text-[15px] font-semibold text-leaf">{t.offerTag}</p>
            </div>
            <ul className={onlyRows ? "lg:columns-2 lg:gap-16" : ""}>
              {category.items.map((item) => (
                <li key={item.id} className="break-inside-avoid border-b border-line last:border-b-0">
                  {item.durations
                    ? <Treatment item={item} locale={locale} t={t} />
                    : <Row item={item} locale={locale} book={book} />}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function Treatment({ item, locale, t }: { item: ServiceItem; locale: Locale; t: T }) {
  const name = itemName(item, locale);
  return (
    <div className="grid gap-3 py-4 md:grid-cols-[minmax(0,1fr)_316px] md:gap-8 lg:grid-cols-[minmax(0,1fr)_532px] lg:gap-12 lg:py-5">
      <div>
        <h3 className="h3">{name}</h3>
        {(item.bestseller || item.signature) && (
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] font-semibold leading-snug">
            {item.signature && <span className="rounded bg-sun px-1.5 py-0.5">{t.signature}</span>}
            {item.bestseller && <span className="rounded bg-sun-light px-1.5 py-0.5">{t.popular}</span>}
          </p>
        )}
        <p className="mt-1.5 text-[15px] leading-snug text-soft">{itemDesc(item, locale)}</p>
      </div>
      <ul className="grid grid-cols-3 content-start gap-1.5 sm:gap-2 lg:grid-cols-5">
        {item.durations!.map((d) => (
          <li key={d.min}>
            <BookButton
              serviceId={item.id}
              durationMin={d.min}
              source={`services:${item.id}`}
              aria-label={`${formatMinutes(d.min, locale)} ${formatVnd(d.price, locale)}, ${name}`}
              className="chip min-h-[56px] w-full flex-col px-0 leading-tight"
            >
              <span className="font-normal">{formatMinutes(d.min, locale)}</span>
              <span className="price tracking-tight">{formatVnd(d.price, locale)}</span>
            </BookButton>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One-price treatments: the whole line is the button. */
function Row({ item, locale, book }: { item: ServiceItem; locale: Locale; book: string }) {
  const desc = itemDesc(item, locale);
  return (
    <BookButton
      serviceId={item.id}
      source={`services:${item.id}`}
      className="-mx-2 grid min-h-[52px] grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 rounded-ctl px-2 py-2.5 hover:bg-shell sm:gap-5"
    >
      <span className="hyphens-auto leading-snug [overflow-wrap:anywhere]">
        <span className="font-semibold">{itemName(item, locale)}</span>
        {desc && <span className="mt-0.5 block text-[15px] text-soft">{desc}</span>}
      </span>
      <span className="price text-right leading-snug max-sm:w-min">
        {item.priceRange
          ? <>{formatVnd(item.priceRange[0], locale).replace("₫", "")}–<wbr />{formatVnd(item.priceRange[1], locale)}</>
          : formatVnd(item.flatPrice ?? 0, locale)}
      </span>
      <span className="link text-[15px]">{book}</span>
    </BookButton>
  );
}
