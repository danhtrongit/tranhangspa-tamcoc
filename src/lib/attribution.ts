import { readConsent } from "./consent";

// Where did this visit come from? Read once from the landing URL and kept in memory only.
export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer?: string;
  /** Google click id: only included when the visitor accepted advertising cookies. */
  gclid?: string;
};

declare global {
  interface Window {
    /** Query string of the first page of this visit, saved by the inline script in GoogleTag.tsx. */
    __thspaLanding?: string;
  }
}

let landing: Attribution | null = null;
/** true for any Google Ads click. wbraid/gbraid (iOS) are not click ids and must not be uploaded as gclid. */
let fromGoogleAds = false;

/**
 * Safe to call late: the landing query string was saved while the first page was parsed,
 * so utm tags and the click id survive client-side navigation.
 */
export function captureLanding() {
  if (landing || typeof window === "undefined") return;
  const q = new URLSearchParams(window.__thspaLanding ?? location.search);
  const get = (k: string) => q.get(k)?.slice(0, 200) || undefined;
  let referrer: string | undefined;
  try {
    const host = document.referrer ? new URL(document.referrer).hostname : "";
    referrer = host && host !== location.hostname ? host : undefined;
  } catch {}
  fromGoogleAds = ["gclid", "wbraid", "gbraid"].some((k) => q.has(k));
  landing = {
    utm_source: get("utm_source"),
    utm_medium: get("utm_medium"),
    utm_campaign: get("utm_campaign"),
    gclid: get("gclid"),
    referrer,
  };
}

export function getAttribution(): Attribution {
  captureLanding();
  const { gclid, ...rest } = landing ?? {};
  // A Google click without utm tags is still worth knowing as "google ads"; that is not an identifier.
  const base = fromGoogleAds && !rest.utm_source ? { ...rest, utm_source: "google", utm_medium: "cpc" } : rest;
  return readConsent()?.ads && gclid ? { ...base, gclid } : base;
}
