import type { Locale } from "@/i18n/config";
import { serviceCategories, type Duration } from "@/data/services";
import { categoryName, itemName } from "@/lib/localize";

/** Compact, already-localized list handed to the client booking sheet. */
export type BookableService = {
  id: string;
  name: string;
  /** Vietnamese name for the receptionist; missing when `name` already is the same text */
  nameVi?: string;
  category: string;
  durations?: Duration[];
};

export function bookableServices(locale: Locale): BookableService[] {
  return serviceCategories.flatMap((c) =>
    c.items.map((i) => {
      const name = itemName(i, locale);
      return {
        id: i.id,
        name,
        nameVi: i.name.vi === name ? undefined : i.name.vi,
        category: categoryName(c, locale),
        durations: i.durations,
      };
    }),
  );
}
