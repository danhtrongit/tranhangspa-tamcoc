import { chmodSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { addDays, spaNow } from "@/lib/booking/time";

// One SQLite file for bookings and the anonymous click log. Opened on first use, never at build time.

/** Append only: entry N upgrades a database from version N to N+1. Never edit a released entry. */
const MIGRATIONS = [
  `CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL) STRICT;

   CREATE TABLE bookings (
     code TEXT PRIMARY KEY,
     created_at TEXT NOT NULL,          -- ISO, UTC
     channel TEXT NOT NULL,             -- whatsapp | request
     locale TEXT NOT NULL,
     service_id TEXT,                   -- NULL = "help me choose"
     duration_min INTEGER,
     visit_date TEXT NOT NULL,          -- YYYY-MM-DD, spa time
     visit_time TEXT NOT NULL,          -- HH:mm, spa time
     guests INTEGER NOT NULL,
     name TEXT NOT NULL,
     contact TEXT NOT NULL DEFAULT '',
     notes TEXT NOT NULL DEFAULT '',
     subtotal INTEGER,                  -- VND, NULL = no fixed price
     discount_percent INTEGER NOT NULL DEFAULT 0,
     total INTEGER,                     -- VND after discount
     price_is_from INTEGER NOT NULL DEFAULT 0,
     gclid TEXT,                        -- only with advertising consent
     status TEXT NOT NULL DEFAULT 'new',
     staff_note TEXT NOT NULL DEFAULT '',
     search TEXT NOT NULL               -- name, code, contact without accents and spaces
   ) STRICT;
   CREATE INDEX bookings_visit ON bookings (visit_date, visit_time);
   CREATE INDEX bookings_status ON bookings (status, visit_date);

   -- Only the day is kept and nothing points to a booking, so a row cannot be traced to a person.
   CREATE TABLE events (
     day TEXT NOT NULL,                 -- YYYY-MM-DD, spa time
     type TEXT NOT NULL,
     source TEXT NOT NULL,              -- which button
     path TEXT NOT NULL,
     utm_source TEXT, utm_medium TEXT, utm_campaign TEXT, referrer TEXT
   ) STRICT;
   CREATE INDEX events_day ON events (day);`,
];

const store = globalThis as typeof globalThis & { __thspaDb?: { db: DatabaseSync; purgedOn: string } };

export function dataDir(): string {
  return resolve(/* turbopackIgnore: true */ process.env.DATA_DIR || "./data");
}

export function getDb(): DatabaseSync {
  if (process.env.NEXT_PHASE === "phase-production-build") throw new Error("Database must not be opened during the build");
  store.__thspaDb ??= { db: open(), purgedOn: "" };
  const { db } = store.__thspaDb;
  const today = spaNow().date;
  if (store.__thspaDb.purgedOn !== today) {
    store.__thspaDb.purgedOn = today;
    purgeOld(db, today);
  }
  return db;
}

/** For tests and clean shutdown. */
export function closeDb() {
  store.__thspaDb?.db.close();
  store.__thspaDb = undefined;
}

export function transaction<T>(db: DatabaseSync, run: () => T): T {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = run();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

function open(): DatabaseSync {
  const dir = dataDir();
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const file = join(dir, "spa.db");
  const db = new DatabaseSync(file);
  // secure_delete overwrites deleted rows, so "delete permanently" really removes personal data
  db.exec("PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; PRAGMA secure_delete = ON;");
  try {
    chmodSync(file, 0o600);
  } catch {} // some mounted volumes do not support it
  migrate(db);
  return db;
}

function migrate(db: DatabaseSync) {
  transaction(db, () => {
    const { user_version } = db.prepare("PRAGMA user_version").get() as { user_version: number };
    if (user_version > MIGRATIONS.length) throw new Error("Database was created by a newer version of the website");
    for (const sql of MIGRATIONS.slice(user_version)) db.exec(sql);
    db.exec(`PRAGMA user_version = ${MIGRATIONS.length}`);
  });
}

/** Privacy page: bookings go 12 months after the visit. The anonymous click log goes after 24. */
function purgeOld(db: DatabaseSync, today: string) {
  const gone = db.prepare("DELETE FROM bookings WHERE visit_date < ?").run(addDays(today, -365)).changes;
  db.prepare("DELETE FROM events WHERE day < ?").run(addDays(today, -730));
  // the write-ahead log still holds the old rows until it is folded in
  if (gone) db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
}
