import { getDb } from "@/server/db";

export const dynamic = "force-dynamic";

let lastWrite = 0;

/** 200 only when the database can be written. Anybody can call this, so it writes at most once a minute. */
export function GET() {
  try {
    const db = getDb();
    if (Date.now() - lastWrite < 55_000) {
      db.prepare("SELECT 1 FROM meta LIMIT 1").get();
      return Response.json({ ok: true });
    }
    db.prepare("INSERT INTO meta (key, value) VALUES ('health', ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value").run(new Date().toISOString());
    lastWrite = Date.now();
    return Response.json({ ok: true });
  } catch (error) {
    console.error("health:", (error as Error).message);
    return Response.json({ ok: false }, { status: 503 });
  }
}
