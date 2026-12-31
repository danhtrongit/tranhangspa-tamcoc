import { allItems } from "./services";

// The website only shows list prices. It says that booking ahead gets a discount and asks guests to message the spa
// (owner, 31 Dec 2026). The spa gives the amount itself: never calculate or state it here.
export const MAX_GUESTS = 30;

export type BookingChannel = "whatsapp" | "request";

export type Quote = {
  /** thousands of VND, list price for all guests */
  total: number;
  /** true when the service only has a price range: the number is the lower bound ("from") */
  isFrom: boolean;
};

/** Price for `guests` people all taking the same treatment. Null when it cannot be priced. */
export function getQuote(
  serviceId: string | null | undefined,
  durationMin: number | null | undefined,
  guests: number,
): Quote | null {
  if (!serviceId) return null;
  const item = allItems().find((i) => i.id === serviceId);
  if (!item) return null;
  let unit: number;
  let isFrom = false;
  if (item.durations?.length) {
    const d = item.durations.find((x) => x.min === durationMin);
    if (!d) return null;
    unit = d.price;
  } else if (typeof item.flatPrice === "number") {
    unit = item.flatPrice;
  } else if (item.priceRange) {
    unit = item.priceRange[0];
    isFrom = true;
  } else return null;

  return { total: unit * guests, isFrom };
}
