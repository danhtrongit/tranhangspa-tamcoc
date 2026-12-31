import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { getDb } from "./db";
import { rateLimiter } from "./http";

// One shared password for the spa team. The session is a signed expiry date in a cookie, nothing is stored.

export const SESSION_COOKIE = "thspa_admin";
export const SESSION_DAYS = 30;
export const MIN_PASSWORD = 10;

/** Null when unset or too short: login is then switched off. */
function password(): string | null {
  const value = process.env.ADMIN_PASSWORD ?? "";
  return value.length >= MIN_PASSWORD ? value : null;
}
export const loginEnabled = () => password() !== null;

/** SESSION_SECRET, or a random one created once and kept in the database. */
function secret(): string {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  const db = getDb();
  db.prepare("INSERT INTO meta (key, value) VALUES ('session_secret', ?) ON CONFLICT (key) DO NOTHING").run(randomBytes(32).toString("hex"));
  return (db.prepare("SELECT value FROM meta WHERE key = 'session_secret'").get() as { value: string }).value;
}

const hmac = (key: string | Buffer, text: string) => createHmac("sha256", key).update(text).digest();

/** The password is part of the key, so changing it signs everybody out. */
const sign = (text: string, pass: string) => hmac(hmac(secret(), `session:${pass}`), text).toString("base64url");

/** Constant time: both sides are hashed to the same length first. */
function sameText(a: string, b: string): boolean {
  const key = randomBytes(32);
  return timingSafeEqual(hmac(key, a), hmac(key, b));
}

export function checkPassword(attempt: string): boolean {
  const pass = password();
  return pass !== null && sameText(attempt, pass);
}

const QUARTER_HOUR = 15 * 60_000;
const perVisitor = rateLimiter(5, QUARTER_HOUR);
const everybody = rateLimiter(50, QUARTER_HOUR);
const alarm = rateLimiter(1, QUARTER_HOUR);

/**
 * One login attempt. The limit is per visitor only: with a shared one, a stranger who keeps guessing could lock the spa out.
 * Guessing from many addresses shows up in the log, and a long password is what stops it.
 */
export function tryLogin(visitor: string, attempt: string): "ok" | "wrong" | "limited" {
  if (!perVisitor(visitor)) return "limited";
  if (checkPassword(attempt)) {
    perVisitor.reset(visitor);
    return "ok";
  }
  if (!everybody("all") && alarm("all")) console.error("login: more than 50 wrong passwords in 15 minutes");
  return "wrong";
}

export function createSession(now = Date.now()): string {
  const pass = password();
  if (!pass) throw new Error("ADMIN_PASSWORD is not set");
  const expires = String(now + SESSION_DAYS * 86_400_000);
  return `${expires}.${sign(expires, pass)}`;
}

export function verifySession(token: string | undefined, now = Date.now()): boolean {
  const pass = password();
  const [expires, signature, ...rest] = (token ?? "").split(".");
  if (!pass || !signature || rest.length || !/^\d{13}$/.test(expires)) return false;
  return sameText(signature, sign(expires, pass)) && Number(expires) > now;
}
