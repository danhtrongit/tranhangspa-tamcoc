import { site } from "@/data/site";
import { CONSENT_COOKIE, CONSENT_EVENT, CONSENT_VERSION } from "@/lib/consent";
import { GA_ID, GOOGLE_ADS_ID } from "@/lib/analytics";

const LIVE_HOST = new URL(site.domain).hostname.replaceAll(".", "\\.");

/**
 * Google tag with Consent Mode v2: everything is denied until the visitor accepts.
 * - Google Ads runs in "advanced" mode: while denied it sets no cookies and sends only cookieless
 *   pings, with the click id redacted (ads_data_redaction).
 * - GA4 starts only after "statistics" is accepted. Its cookieless pings would still carry the full page
 *   address including gclid, which the redaction setting does not cover, and the privacy page promises
 *   anonymous signals only. It also saves a second ~150 kB script for everybody else.
 *
 * The first script is plain inline HTML, not next/script: it must run while the page is parsed, so that
 * consent defaults come before every config/event, and the landing URL (utm, gclid) is remembered
 * before any client-side navigation can replace it.
 *
 * One gtag.js serves both products. It is loaded with the Ads id, so a wrong or empty GA id can never
 * break Ads conversions. GA4 page views after client navigation come from Enhanced measurement
 * ("Page changes based on browser history events", on by default); do not also send page_view by hand.
 *
 * gtag.js is only downloaded on the live domain, so local and preview copies can never add test clicks
 * to the real Ads account. There, calls just collect in window.dataLayer, which is handy for checking.
 */
export default function GoogleTag() {
  const ga4 = `var started;
function ga(on){window['ga-disable-${GA_ID}']=!on;if(on&&!started){started=1;gtag('config','${GA_ID}');}}
ga(a==='granted');window.addEventListener('${CONSENT_EVENT}',function(e){ga(e.detail.analytics);});`;
  const boot = `
window.__thspaLanding=window.__thspaLanding||location.search;
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
(function(){
var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=${CONSENT_VERSION}\\.([01])\\.([01])(?:;|$)/);
var a=m&&m[1]==='1'?'granted':'denied',d=m&&m[2]==='1'?'granted':'denied';
gtag('consent','default',{analytics_storage:a,ad_storage:d,ad_user_data:d,ad_personalization:d});
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);
gtag('js',new Date());gtag('config','${GOOGLE_ADS_ID}');
${GA_ID ? ga4 : ""}
if(/(^|\\.)${LIVE_HOST}$/.test(location.hostname))document.addEventListener('DOMContentLoaded',function(){
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}';document.head.appendChild(s);});
})();`;
  return <script id="google-consent" dangerouslySetInnerHTML={{ __html: boot }} />;
}
