import { parseConsent } from "@/lib/consent";
import { BOOKING_CODE, type BookingResponse } from "@/lib/booking/types";
import { addDays, spaNow } from "@/lib/booking/time";
import { getDb, transaction } from "./db";
import { insertEvent } from "./events";
import { clientKey, isSameOrigin, rateLimiter, readJson } from "./http";
import { searchKey } from "./text";
import { asObject, cleanSource, cleanTraffic, validateBooking, type ValidBooking } from "./validate";

export const STATUSES = ["new", "confirmed", "arrived", "no_show", "cancelled"] as const;
export type BookingStatus = (typeof STATUSES)[number];

export type BookingRow = {
  code: string;
  created_at: string;
  channel: ValidBooking["channel"];
  locale: ValidBooking["locale"];
  service_id: string | null;
  duration_min: number | null;
  visit_date: string;
  visit_time: string;
  guests: number;
  name: string;
  contact: string;
  notes: string;
  subtotal: number | null;
  discount_percent: number;
  total: number | null;
  price_is_from: number;
  gclid: string | null;
  status: BookingStatus;
  staff_note: string;
};

const TEN_MINUTES = 10 * 60_000;
// Generous per visitor: a whole hostel can share one IP. The second limit stops a flood from many IPs.
const perVisitor = rateLimiter(12, TEN_MINUTES);
const overall = rateLimiter(1000, TEN_MINUTES);

/** Handles POST /api/bookings. `created` is set only when a new booking was stored, i.e. the spa must be told. */
export async function receiveBooking(request: Request): Promise<{ response: Response; created?: ValidBooking }> {
  const reply = (body: BookingResponse, status = 200) => ({ response: Response.json(body, { status }) });
  if (!isSameOrigin(request)) return reply({ ok: false, error: "invalid" }, 403);
  if (!perVisitor(clientKey(request.headers)) || !overall("all")) return reply({ ok: false, error: "rate_limited" }, 429);

  const body = asObject(await readJson(request, 10_000));
  const code = String(body.code ?? "");
  // Honeypot: tell the bot it worked, store nothing.
  if (body.extra) return reply({ ok: true, code });

  try {
    const stored = BOOKING_CODE.test(code) ? getBooking(code) : undefined;
    const adsConsent = parseConsent(request.headers.get("cookie") ?? "")?.ads ?? false;
    const result = validateBooking(body, { adsConsent });
    if (stored) {
      if (result.ok) switchToWhatsapp(stored, result.booking);
      return reply({ ok: true, code }); // also when its time has passed since
    }
    if (!result.ok) return reply({ ok: false, error: "invalid", fields: result.fields }, 400);

    const { booking } = result;
    const isNew = transaction(getDb(), () => {
      if (!insertBooking(booking)) return false;
      // Where bookings come from is counted apart from the booking, like every other tap.
      insertEvent({
        type: "booking_submit", source: cleanSource(body.source), path: `/${booking.locale}`, traffic: cleanTraffic(body.attribution),
      });
      return true;
    });
    return { ...reply({ ok: true, code }), created: isNew ? booking : undefined };
  } catch (error) {
    console.error("booking not saved:", (error as Error).message);
    return reply({ ok: false, error: "server" }, 500);
  }
}

/**
 * "Send request" got no answer in time but was stored, and the guest then chose WhatsApp: same booking, now with the
 * WhatsApp price. Only for the very same visit, and nothing the guest typed is changed.
 */
function switchToWhatsapp(old: BookingRow, b: ValidBooking) {
  const same = old.channel === "request" && b.channel === "whatsapp" && old.status === "new" && old.name === b.name &&
    old.service_id === b.serviceId && old.duration_min === b.durationMin && old.visit_date === b.date && old.visit_time === b.time &&
    old.guests === b.guests;
  if (!same) return;
  getDb().prepare("UPDATE bookings SET channel = ?, discount_percent = ?, total = ? WHERE code = ?").run(b.channel, b.discountPercent, b.total, b.code);
}

/** False when the code already exists. */
export function insertBooking(b: ValidBooking): boolean {
  const { changes } = getDb().prepare(
    `INSERT INTO bookings (code, created_at, channel, locale, service_id, duration_min, visit_date, visit_time, guests,
       name, contact, notes, subtotal, discount_percent, total, price_is_from, gclid, search)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (code) DO NOTHING`,
  ).run(
    b.code, new Date().toISOString(), b.channel, b.locale, b.serviceId, b.durationMin, b.date, b.time, b.guests,
    b.name, b.contact, b.notes, b.subtotal, b.discountPercent, b.total, Number(b.priceIsFrom), b.gclid,
    searchKey(`${b.name} ${b.code} ${b.contact}`),
  );
  return Number(changes) === 1;
}

export function getBooking(code: string): BookingRow | undefined {
  return getDb().prepare("SELECT * FROM bookings WHERE code = ?").get(code) as BookingRow | undefined;
}

export type BookingView = "today" | "upcoming" | "all";

/** New requests first. "today" also shows new requests for later days, so none is overlooked. */
export function listBookings(view: BookingView, query: string, limit: number): BookingRow[] {
  const today = spaNow().date;
  const [where, order, args]: [string, string, string[]] =
    view === "today"
      ? ["visit_date = ? OR (visit_date > ? AND status = 'new')", "ASC", [today, today]]
      : view === "upcoming"
        ? ["visit_date > ?", "ASC", [today]]
        : ["instr(search, ?) > 0", "DESC", [searchKey(query)]];
  return getDb().prepare(
    `SELECT * FROM bookings WHERE ${where}
     ORDER BY status = 'new' AND visit_date >= ? DESC, visit_date ${order}, visit_time ${order} LIMIT ?`,
  ).all(...args, today, limit) as BookingRow[];
}

/** New requests whose day has not passed: these still need an answer. */
export function countNew(): number {
  return (getDb().prepare("SELECT count(*) AS n FROM bookings WHERE status = 'new' AND visit_date >= ?").get(spaNow().date) as { n: number }).n;
}

export function setBookingStatus(code: string, status: BookingStatus) {
  getDb().prepare("UPDATE bookings SET status = ? WHERE code = ?").run(status, code);
}

export function setStaffNote(code: string, note: string) {
  getDb().prepare("UPDATE bookings SET staff_note = ? WHERE code = ?").run(note, code);
}

export function deleteBooking(code: string) {
  const db = getDb();
  db.prepare("DELETE FROM bookings WHERE code = ?").run(code);
  db.exec("PRAGMA wal_checkpoint(TRUNCATE)"); // removes the deleted text from the log file too
}

export function allBookings(): BookingRow[] {
  return getDb().prepare("SELECT * FROM bookings ORDER BY created_at DESC").all() as BookingRow[];
}

export type Count = { label: string | null; n: number };

/** Bookings received in the last `days` days (spa time), counted by one column. */
export function countBookings(column: "status" | "service_id" | "locale", days: number): Count[] {
  // midnight in Vietnam (UTC+7, no daylight saving) as a UTC timestamp
  const since = new Date(`${addDays(spaNow().date, 1 - days)}T00:00:00+07:00`).toISOString();
  return getDb().prepare(
    `SELECT ${column} AS label, count(*) AS n FROM bookings WHERE created_at >= ? GROUP BY 1 ORDER BY n DESC`,
  ).all(since) as Count[];
}
