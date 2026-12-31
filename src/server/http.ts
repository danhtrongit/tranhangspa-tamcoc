import { createHash, randomBytes } from "node:crypto";
import { isIPv6 } from "node:net";

/** False for posts sent by another website. Requests without browser headers (curl) carry no visitor and pass. */
export function isSameOrigin(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite) return fetchSite === "same-origin";
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Parsed JSON body, or undefined when it is too big, not JSON or broken. */
export async function readJson(request: Request, maxBytes: number): Promise<unknown> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json") || !request.body) return undefined;
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for await (const chunk of request.body as unknown as AsyncIterable<Uint8Array>) {
      size += chunk.byteLength;
      if (size > maxBytes) return undefined;
      chunks.push(chunk);
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return undefined;
  }
}

const salt = randomBytes(16);

/** One IPv6 customer owns a whole /64 (2^64 addresses), so only that part counts. IPv4 stays as it is. */
export function network(ip: string): string {
  const address = ip.replace(/^::ffff:(?=\d+\.)/i, "");
  if (!isIPv6(address)) return address;
  const [head, tail] = address.split("%")[0].split("::").map((part) => (part ? part.split(":") : []));
  const groups = tail ? [...head, ...Array(Math.max(0, 8 - head.length - tail.length)).fill("0"), ...tail] : head;
  return groups.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(":");
}

/**
 * Key for rate limiting: a salted hash of the visitor's IP, kept in memory only.
 * Each trusted proxy appends the address it saw, so count from the right; anything further left can be faked.
 */
export function clientKey(headers: Headers): string {
  const hops = Math.max(1, Math.trunc(Number(process.env.TRUSTED_PROXY_HOPS)) || 1);
  const chain = (headers.get("x-forwarded-for") ?? "").split(",").map((x) => x.trim());
  const ip = chain[Math.max(0, chain.length - hops)];
  return createHash("sha256").update(salt).update(network(ip)).digest("base64url");
}

/** Fixed-window counter in memory. Returns a function that is true while the key is under its limit. */
export function rateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, { count: number; until: number }>();
  const take = (key: string, now = Date.now()): boolean => {
    if (hits.size > 5000) for (const [k, v] of hits) if (v.until <= now) hits.delete(k);
    const entry = hits.get(key);
    if (!entry || entry.until <= now) {
      hits.set(key, { count: 1, until: now + windowMs });
      return true;
    }
    return ++entry.count <= limit;
  };
  return Object.assign(take, { reset: (key: string) => void hits.delete(key) });
}
