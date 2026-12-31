import { site } from "@/data/site";

const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Date and time at the spa right now, whatever the visitor's own time zone. */
export function spaNow(now: Date = new Date()): { date: string; time: string } {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: site.timeZone, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(now).map((x) => [x.type, x.value]),
  );
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function isOpenNow(now: Date = new Date()): boolean {
  const { time } = spaNow(now);
  return time >= site.hours.open && time < site.hours.close;
}

/** Bookable start times: every 30 min, at least 15 min from now, finished by closing time. */
export function timeSlots(date: string, durationMin: number | null, now: Date = new Date()): string[] {
  const today = spaNow(now);
  const last = toMin(site.hours.close) - (durationMin ?? 30);
  const earliest = date === today.date ? toMin(today.time) + 15 : 0;
  const out: string[] = [];
  for (let m = toMin(site.hours.open); m <= last; m += 30) if (m >= earliest) out.push(toTime(m));
  return date < today.date ? [] : out;
}

/** The value of a date field, or "" while it is empty or no usable date (some browsers accept the year 12027). */
export const dateValue = (raw: string): string => (/^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : "");

/**
 * Which day button fits a chosen date. The form keeps the date itself, never "tomorrow": that word means another day
 * after midnight. Null when the date has passed, so the guest has to choose again.
 */
export function dayButton(date: string, today: string): "today" | "tomorrow" | "other" | null {
  if (date < today) return null;
  return date === today ? "today" : date === addDays(today, 1) ? "tomorrow" : "other";
}
