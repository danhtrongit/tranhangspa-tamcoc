import { Navigation } from "lucide-react";
import Image from "next/image";
import TrackedLink from "@/components/analytics/TrackedLink";
import MapFrame from "@/components/home/MapFrame";
import { clock } from "@/components/layout/clock";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { fill } from "@/lib/format";

export default function FindUs({ locale, t, common, photoAlt }: {
  locale: Locale; t: Dictionary["findUs"]; common: Dictionary["common"]; photoAlt: string;
}) {
  const hours = fill(common.openDaily, { open: clock(site.hours.open), close: clock(site.hours.close) });
  return (
    <section id="contact" className="section bg-shell" aria-labelledby="contact-title">
      <div className="container grid gap-8 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-10">
        <div className="md:max-lg:col-span-2">
          <h2 id="contact-title" className="h2">{t.title}</h2>
          <p className="mt-3">{t.intro}</p>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            <div className="py-3">
              <dt className="text-[15px] text-soft">{t.address}</dt>
              <dd className="font-semibold">{locale === "vi" ? site.address.vi : site.address.en}</dd>
            </div>
            <div className="py-3">
              <dt className="text-[15px] text-soft">{t.hours}</dt>
              <dd className="font-semibold">{hours}</dd>
            </div>
            <div className="py-3">
              <dt className="text-[15px] text-soft">{t.phone}</dt>
              <dd>
                <TrackedLink event="call_click" source="find_us" href={site.tel} className="link inline-flex min-h-[44px] items-center">
                  {site.phoneDisplay}
                </TrackedLink>
              </dd>
            </div>
          </dl>
          <TrackedLink event="directions_click" source="find_us" href={site.directionsUrl} className="btn-line mt-5 max-sm:w-full">
            <Navigation aria-hidden="true" className="h-5 w-5" />
            {common.directions}
          </TrackedLink>
        </div>
        <Image
          src="/images/photos/storefront.webp"
          alt={photoAlt}
          width={960}
          height={1200}
          sizes="(min-width: 1024px) 340px, (min-width: 768px) 46vw, 100vw"
          className="h-full w-full object-cover max-md:aspect-square max-md:object-[50%_35%] md:aspect-[4/5]"
        />
        <div className="flex flex-col gap-2">
          <div className="flex-1"><MapFrame title={t.mapTitle} /></div>
          <TrackedLink event="directions_click" source="find_us_map" href={site.mapsUrl} className="link inline-flex min-h-[44px] items-center self-start">
            {t.openMaps}
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
