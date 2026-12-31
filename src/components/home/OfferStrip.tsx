import TrackedLink from "@/components/analytics/TrackedLink";
import { WhatsappIcon } from "@/components/icons";
import { whatsappLink } from "@/data/site";
import type { Dictionary } from "@/i18n/en";

export default function OfferStrip({ t, common }: { t: Dictionary["offer"]; common: Dictionary["common"] }) {
  return (
    <section className="bg-sun-light">
      <div className="container flex flex-col gap-4 py-7 md:flex-row md:items-center md:justify-between md:gap-10 lg:py-8">
        <div className="lg:flex lg:items-center lg:gap-8">
          <h2 className="h2 lg:shrink-0">{t.title}</h2>
          <p className="mt-1.5 max-w-xl lg:mt-0">{t.body}</p>
        </div>
        <TrackedLink event="whatsapp_click" source="offer" href={whatsappLink(common.whatsappGreeting)} className="btn-wa shrink-0 max-sm:w-full max-md:self-start">
          <WhatsappIcon className="h-6 w-6" />
          {common.whatsapp}
        </TrackedLink>
      </div>
    </section>
  );
}
