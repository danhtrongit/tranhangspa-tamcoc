import { site } from "@/data/site";
import { MAX_GUESTS, getQuote, type BookingChannel } from "@/data/offer";
import { allItems } from "@/data/services";
import { isLocale, type Locale } from "@/i18n/config";
import { EVENT_TYPES, type EventType } from "@/lib/analytics";
import type { Attribution } from "@/lib/attribution";
import { BOOKING_CODE, BOOKING_LIMITS } from "@/lib/booking/types";
import { addDays, spaNow } from "@/lib/booking/time";
import { cleanText } from "./text";

/** A visitor may fill in the form slowly: the chosen time can be this far in the past when it arrives. */
const PAST_GRACE_MIN = 30;

export type Traffic = Omit<Attribution, "gclid">;

export type ValidBooking = {
  code: string;
  locale: Locale;
  channel: BookingChannel;
  serviceId: string | null;
  durationMin: number | null;
  date: string;
  time: string;
  guests: number;
  name: string;
  contact: string;
  notes: string;
  /** VND */
  subtotal: number | null;
  discountPercent: number;
  total: number | null;
  priceIsFrom: boolean;
  gclid: string | null;
};

type Json = Record<string, unknown>;
export const asObject = (v: unknown): Json => (v && typeof v === "object" && !Array.isArray(v) ? (v as Json) : {});

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

const isRealDate = (d: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(`${d}T00:00:00Z`)) && addDays(d, 0) === d;

/** An email address, or something with enough digits to be a phone number. */
const canReply = (contact: string) => /^\S+@\S+\.\S+$/.test(contact) || contact.replace(/\D/g, "").length >= 7;

export function validateBooking(
  body: unknown,
  { adsConsent, now = new Date() }: { adsConsent: boolean; now?: Date },
): { ok: true; booking: ValidBooking } | { ok: false; fields: string[] } {
  const b = asObject(body);
  const bad = new Set<string>();
  const need = (field: string, valid: boolean) => void (valid || bad.add(field));

  const code = String(b.code ?? "");
  need("code", BOOKING_CODE.test(code));
  const locale = String(b.locale ?? "");
  need("locale", isLocale(locale));
  const channel = b.channel as BookingChannel;
  need("channel", channel === "whatsapp" || channel === "request");

  const serviceId = b.serviceId ?? null;
  const service = allItems().find((i) => i.id === serviceId);
  need("serviceId", serviceId === null || !!service);
  // Without a treatment, or for one sold without durations, there is no duration to check.
  const durationMin = service?.durations && typeof b.durationMin === "number" ? b.durationMin : null;
  need("durationMin", !service?.durations || service.durations.some((d) => d.min === durationMin));

  const today = spaNow(now);
  const date = String(b.date ?? "");
  need("date", isRealDate(date) && date >= today.date && date <= addDays(today.date, BOOKING_LIMITS.daysAhead));
  const time = String(b.time ?? "");
  const start = /^([01]\d|2[0-3]):[0-5]\d$/.test(time) ? minutes(time) : NaN;
  need("time", start >= minutes(site.hours.open) && start + (durationMin ?? 30) <= minutes(site.hours.close));
  if (date === today.date) need("time", start >= minutes(today.time) - PAST_GRACE_MIN);

  const guests = b.guests as number;
  need("guests", Number.isInteger(guests) && guests >= 1 && guests <= MAX_GUESTS);

  const name = cleanText(b.name);
  need("name", name.length >= 1 && name.length <= BOOKING_LIMITS.name);
  const contact = cleanText(b.contact);
  need("contact", contact.length <= BOOKING_LIMITS.contact && (channel !== "request" || canReply(contact)));
  const notes = cleanText(b.notes, true);
  need("notes", notes.length <= BOOKING_LIMITS.notes);

  if (bad.size) return { ok: false, fields: [...bad] };

  const quote = getQuote(service?.id, durationMin, guests, channel);
  const gclid = asObject(b.attribution).gclid;
  return {
    ok: true,
    booking: {
      code, locale: locale as Locale, channel, serviceId: service?.id ?? null, durationMin, date, time, guests, name, contact, notes,
      subtotal: quote && Math.round(quote.subtotal * 1000),
      discountPercent: quote?.discountPercent ?? 0,
      total: quote && Math.round(quote.total * 1000),
      priceIsFrom: quote?.isFrom ?? false,
      gclid: adsConsent && typeof gclid === "string" && /^[\w-]{10,200}$/.test(gclid) ? gclid : null,
    },
  };
}

export function cleanTraffic(value: unknown): Traffic {
  const a = asObject(value);
  const get = (key: string) => cleanText(a[key]).slice(0, 100) || undefined;
  return { utm_source: get("utm_source"), utm_medium: get("utm_medium"), utm_campaign: get("utm_campaign"), referrer: get("referrer") };
}

export type ValidEvent = { type: EventType; source: string; path: string; traffic: Traffic };

/** "hero" or "services:thai-massage"; anything else did not come from our own buttons. */
export function cleanSource(value: unknown): string {
  const source = cleanText(value).slice(0, 80);
  return /^[a-z][a-z_]*(:[a-z0-9-]+)?$/.test(source) ? source : "?";
}

export function validateEvent(body: unknown): ValidEvent | null {
  const b = asObject(body);
  // booking_submit is counted by the bookings endpoint itself
  const type = EVENT_TYPES.find((t) => t === b.type && t !== "booking_submit");
  if (!type) return null;
  const path = cleanText(b.path).split(/[?#]/)[0].slice(0, 120);
  return { type, source: cleanSource(b.source), path: path.startsWith("/") ? path : "/", traffic: cleanTraffic(b.attribution) };
}
