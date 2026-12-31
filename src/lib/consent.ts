// Cookie consent state. Stored in one first-party cookie so the inline script in
// GoogleTag.tsx can restore it before gtag.js loads.

export const CONSENT_COOKIE = "thspa_consent";
export const CONSENT_VERSION = 1;
const MAX_AGE = 60 * 60 * 24 * 180; // ask again after 6 months

export type Consent = { analytics: boolean; ads: boolean };

/** Fired on window after the choice changes; detail = Consent. */
export const CONSENT_EVENT = "thspa:consent";
/** Dispatch on window to re-open the banner (footer "Cookie settings"). */
export const OPEN_CONSENT_EVENT = "thspa:open-consent";

export function parseConsent(cookie: string): Consent | null {
  const m = cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(\\d+)\\.([01])\\.([01])(?:;|$)`));
  if (!m || Number(m[1]) !== CONSENT_VERSION) return null;
  return { analytics: m[2] === "1", ads: m[3] === "1" };
}

/** null = visitor has not chosen yet */
export function readConsent(): Consent | null {
  return typeof document === "undefined" ? null : parseConsent(document.cookie);
}

export function saveConsent(c: Consent) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${CONSENT_VERSION}.${+c.analytics}.${+c.ads}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`;
  window.gtag?.("consent", "update", {
    analytics_storage: c.analytics ? "granted" : "denied",
    ad_storage: c.ads ? "granted" : "denied",
    ad_user_data: c.ads ? "granted" : "denied",
    ad_personalization: c.ads ? "granted" : "denied",
  });
  // Google stops reading its cookies after "denied" but leaves them behind: remove them ourselves.
  if (!c.analytics) deleteCookies(/^_ga(_|$)|^_gid$|^_gat/);
  if (!c.ads) deleteCookies(/^_gcl_|^_gac_|^FPGCL/);
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: c }));
}

/** Google writes its cookies on the widest domain it can, so clear every parent domain too. */
function deleteCookies(name: RegExp) {
  const host = location.hostname.split(".");
  const domains = ["", ...host.map((_, i) => `; Domain=${host.slice(i).join(".")}`)];
  for (const pair of document.cookie.split("; ")) {
    const key = pair.split("=")[0];
    if (name.test(key)) for (const d of domains) document.cookie = `${key}=; Path=/; Max-Age=0${d}`;
  }
}
