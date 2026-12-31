import { allItems } from "./services";

// Offer rules set by the owner (29 Dec 2026, widened to every service on 31 Dec 2026):
// 10% off EVERY service when booked ahead on WhatsApp, OR for groups of 3+. Never combined. No end date.
export const OFFER_PERCENT = 10;
export const OFFER_GROUP_SIZE = 3;
export const MAX_GUESTS = 30;

export type BookingChannel = "whatsapp" | "request";

export type Quote = {
  /** thousands of VND, before discount, for all guests */
  subtotal: number;
  /** 0 or OFFER_PERCENT */
  discountPercent: number;
  /** thousands of VND, after discount, for all guests */
  total: number;
  /** true when the service only has a price range: numbers are the lower bound ("from") */
  isFrom: boolean;
};

/** The rule itself: also needed when the guest has not chosen a treatment yet, so there is no price. */
export const offerApplies = (guests: number, channel: BookingChannel) =>
  channel === "whatsapp" || guests >= OFFER_GROUP_SIZE;

/** Price for `guests` people all taking the same treatment. Null when it cannot be priced. */
export function getQuote(
  serviceId: string | null | undefined,
  durationMin: number | null | undefined,
  guests: number,
  channel: BookingChannel,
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

  const subtotal = unit * guests;
  const discountPercent = offerApplies(guests, channel) ? OFFER_PERCENT : 0;
  return { subtotal, discountPercent, total: (subtotal * (100 - discountPercent)) / 100, isFrom };
}
