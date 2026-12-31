import { MapPin } from "lucide-react";
import TrackedLink from "@/components/analytics/TrackedLink";
import { BookButton } from "@/components/booking/BookingProvider";
import { WhatsappIcon } from "@/components/icons";
import { site, whatsappLink } from "@/data/site";
import type { Dictionary } from "@/i18n/en";

const small = "flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-ctl px-2 text-[15px] max-[350px]:px-1 font-semibold leading-tight";

export default function MobileBar({ common }: { common: Dictionary["common"] }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white shadow-bar lg:hidden">
      <div className="pb-safe mx-auto grid max-w-xl grid-cols-[auto_auto_minmax(0,1fr)] gap-2 px-3 pt-2.5">
        <TrackedLink event="directions_click" source="mobile_bar" href={site.directionsUrl} className={`${small} border-2 border-ink`}>
          <MapPin aria-hidden="true" className="h-5 w-5" />
          {common.directions}
        </TrackedLink>
        <TrackedLink
          event="whatsapp_click"
          source="mobile_bar"
          href={whatsappLink(common.whatsappGreeting)}
          className={`${small} bg-leaf text-white`}
        >
          <WhatsappIcon className="h-5 w-5" />
          {common.whatsapp}
        </TrackedLink>
        <BookButton source="mobile_bar" className="btn-book min-h-[56px] px-1.5 min-[350px]:text-lg">
          {common.book}
        </BookButton>
      </div>
    </div>
  );
}
