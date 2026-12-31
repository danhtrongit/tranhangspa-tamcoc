import type { Locale } from "@/i18n/config";
import type { Attribution } from "@/lib/attribution";
import type { BookingChannel } from "@/data/offer";

/** POST /api/bookings request body. The server recomputes every price itself. */
export type BookingInput = {
  /** made in the browser with newBookingCode(), so WhatsApp can open without waiting for the server */
  code: string;
  locale: Locale;
  channel: BookingChannel;
  /** id from src/data/services.ts, or null = "help me choose" */
  serviceId: string | null;
  durationMin: number | null;
  /** YYYY-MM-DD, spa local date */
  date: string;
  /** HH:mm, spa local time */
  time: string;
  guests: number;
  name: string;
  /** phone / WhatsApp number or email. Required when channel = "request" */
  contact?: string;
  notes?: string;
  source: string;
  attribution?: Attribution;
  /** honeypot: must stay empty */
  extra?: string;
};

export type BookingResponse =
  | { ok: true; code: string }
  | { ok: false; error: "invalid" | "rate_limited" | "server"; fields?: string[] };

export const BOOKING_CODE = /^TH-[2-9A-HJ-NP-Z]{6}$/;
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function newBookingCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return "TH-" + Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

export const BOOKING_LIMITS = { name: 80, contact: 120, notes: 500, daysAhead: 90 } as const;
