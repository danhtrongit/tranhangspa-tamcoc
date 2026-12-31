import { getAttribution } from "./attribution";
import { readConsent } from "./consent";

// Google Ads + GA4 + first-party event log. Every tracked action goes through track().

export const GOOGLE_ADS_ID = "AW-18324488973";
/** GA4 measurement id ("G-XXXX"). Empty = GA4 off, Google Ads still works. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

/** Google Ads conversion labels (created in the Ads account; do not rename). */
const CONVERSIONS = {
  /** "Website - Lien he (WhatsApp/Goi/Zalo)" */
  contact: "OgpPCNrkuNscEI2G5qFE",
  /** "Website - Dat lich hen (Booking)" */
  booking: "hOUrCN3kuNscEI2G5qFE",
} as const;

export const EVENT_TYPES = [
  "whatsapp_click",
  "call_click",
  "zalo_click",
  "directions_click",
  "review_click",
  "booking_open",
  "booking_submit",
] as const;
export type EventType = (typeof EVENT_TYPES)[number];

const ADS_CONVERSION: Partial<Record<EventType, keyof typeof CONVERSIONS>> = {
  whatsapp_click: "contact",
  call_click: "contact",
  zalo_click: "contact",
  booking_submit: "booking", // once per saved booking, never on "open form"
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * @param source where on the site it happened, e.g. "hero", "mobile_bar", "services:thai-massage"
 * @param extra  transactionId = booking code, so Google de-duplicates repeats; value in full VND (300000, not 300)
 */
export function track(type: EventType, source: string, extra: { transactionId?: string; value?: number } = {}) {
  if (typeof window === "undefined") return;
  const { transactionId, value } = extra;
  const money = value ? { value, currency: "VND" } : {};

  const conversion = ADS_CONVERSION[type];
  if (conversion) {
    window.gtag?.("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${CONVERSIONS[conversion]}`,
      ...(transactionId ? { transaction_id: transactionId } : {}),
      ...money,
    });
  }
  // GA4 is only started after consent (see GoogleTag.tsx); our own event log below covers everybody.
  if (GA_ID && readConsent()?.analytics) {
    window.gtag?.("event", type === "booking_submit" ? "generate_lead" : type, {
      send_to: GA_ID,
      event_source: source,
      ...(transactionId ? { transaction_id: transactionId } : {}),
      ...money,
    });
  }

  // booking_submit is already stored by POST /api/bookings
  if (type === "booking_submit") return;
  const { gclid: _omit, ...attribution } = getAttribution();
  const body = JSON.stringify({ type, source, path: location.pathname, attribution });
  try {
    if (!navigator.sendBeacon?.("/api/events", new Blob([body], { type: "application/json" }))) {
      void fetch("/api/events", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
    }
  } catch {}
}
