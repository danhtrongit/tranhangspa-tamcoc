import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after } from "node:test";
import { addDays, spaNow } from "@/lib/booking/time";
import { newBookingCode, type BookingInput } from "@/lib/booking/types";
import { closeDb } from "@/server/db";

/** Gives this test file its own empty database. */
export function useTempDb() {
  const dir = mkdtempSync(join(tmpdir(), "thspa-test-"));
  process.env.DATA_DIR = dir;
  after(() => {
    closeDb();
    rmSync(dir, { recursive: true, force: true });
  });
}

export function bookingInput(change: Partial<BookingInput> = {}): BookingInput {
  return {
    code: newBookingCode(), locale: "en", channel: "whatsapp", serviceId: "aroma-massage", durationMin: 60,
    date: addDays(spaNow().date, 1), time: "10:00", guests: 2, name: "Ana", source: "hero", ...change,
  };
}

let visitor = 0;
/** A same-origin POST. Every request comes from another IP unless one is given. */
export function post(path: string, body: unknown, headers: Record<string, string> = {}): Request {
  return new Request(`https://spa.test${path}`, {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: {
      "content-type": "application/json", host: "spa.test", origin: "https://spa.test", "x-forwarded-for": `10.0.0.${++visitor}`, ...headers,
    },
  });
}
