// Google Ads conversion tracking (gtag.js)
// Tag installed in src/app/[locale]/layout.tsx

export const GOOGLE_ADS_ID = "AW-18324488973";

export const CONVERSION_LABELS = {
  /** "Website - Lien he (WhatsApp/Goi/Zalo)" — Người liên hệ */
  contact: "OgpPCNrkuNscEI2G5qFE",
  /** "Website - Dat lich hen (Booking)" — Lượt đặt lịch hẹn */
  booking: "hOUrCN3kuNscEI2G5qFE",
} as const;

export type ConversionType = keyof typeof CONVERSION_LABELS;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fire a Google Ads conversion event. Safe to call anywhere:
 * no-ops on the server or when gtag hasn't loaded (e.g. ad blockers).
 */
export function trackConversion(type: ConversionType) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${CONVERSION_LABELS[type]}`,
  });
}
