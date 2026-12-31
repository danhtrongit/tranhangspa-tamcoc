import type { EventType } from "@/lib/analytics";
import { addDays, spaNow } from "@/lib/booking/time";
import { getDb } from "./db";
import { clientKey, isSameOrigin, rateLimiter, readJson } from "./http";
import { validateEvent, type ValidEvent } from "./validate";

const perVisitor = rateLimiter(120, 10 * 60_000);
const overall = rateLimiter(3000, 10 * 60_000);

/** Handles POST /api/events. The visitor's browser ignores the answer, so it is always 204. */
export async function receiveEvent(request: Request): Promise<Response> {
  if (isSameOrigin(request) && perVisitor(clientKey(request.headers)) && overall("all")) {
    try {
      const event = validateEvent(await readJson(request, 4_000));
      if (event) insertEvent(event);
    } catch (error) {
      console.error("event not saved:", (error as Error).message);
    }
  }
  return new Response(null, { status: 204 });
}

export function insertEvent({ type, source, path, traffic }: ValidEvent) {
  getDb().prepare(
    "INSERT INTO events (day, type, source, path, utm_source, utm_medium, utm_campaign, referrer) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
  ).run(
    spaNow().date, type, source, path,
    traffic.utm_source ?? null, traffic.utm_medium ?? null, traffic.utm_campaign ?? null, traffic.referrer ?? null,
  );
}

export type EventCounts = { label: string | null } & Partial<Record<EventType, number>>;

const GROUPS = {
  total: "NULL",
  button: "source",
  /** "google / cpc / campaign", else the referring website, else NULL */
  traffic: `coalesce(nullif(concat_ws(' / ', utm_source, utm_medium, utm_campaign), ''), referrer)`,
};

/** Taps in the last `days` days, one row per group and one property per event type, busiest first. */
export function countEvents(group: keyof typeof GROUPS, days: number): EventCounts[] {
  const rows = getDb().prepare(
    `SELECT ${GROUPS[group]} AS label, type, count(*) AS n FROM events WHERE day >= ? GROUP BY 1, 2`,
  ).all(addDays(spaNow().date, 1 - days)) as { label: string | null; type: EventType; n: number }[];

  const groups = new Map<string | null, { counts: EventCounts; sum: number }>();
  for (const { label, type, n } of rows) {
    const g = groups.get(label) ?? { counts: { label }, sum: 0 };
    g.counts[type] = n;
    g.sum += n;
    groups.set(label, g);
  }
  return [...groups.values()].sort((a, b) => b.sum - a.sum).slice(0, 25).map((g) => g.counts);
}
