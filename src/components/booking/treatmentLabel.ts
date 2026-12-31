import type { Locale } from "@/i18n/config";
import { formatMinutes } from "@/lib/format";
import type { BookableService } from "@/lib/booking/services";

/** "Thai Massage, 60 min". For the spa: "Thai Massage (Mát Xa Thái), 60 min", as the receptionist reads Vietnamese. */
export function treatmentLabel(service: BookableService, durationMin: number | null | undefined, locale: Locale, forSpa = false) {
  const name = forSpa && service.nameVi ? `${service.name} (${service.nameVi})` : service.name;
  return durationMin ? `${name}, ${formatMinutes(durationMin, locale)}` : name;
}
