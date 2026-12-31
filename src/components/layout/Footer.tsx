import Link from "next/link";
import TrackedLink from "@/components/analytics/TrackedLink";
import { clock } from "@/components/layout/clock";
import CookieSettingsButton from "@/components/layout/CookieSettingsButton";
import Logo from "@/components/layout/Logo";
import { site, whatsappLink } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { fill } from "@/lib/format";

const link = "inline-flex min-h-[44px] items-center underline decoration-white/40 underline-offset-4 hover:decoration-white";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { common, footer } = dict;
  const hours = { open: clock(site.hours.open), close: clock(site.hours.close) };
  return (
    <footer className="bg-ink pb-[max(var(--bar-h),var(--consent-h,0px))] text-white [&_:focus-visible]:outline-white">
      <div className="container grid gap-x-12 gap-y-9 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1.4fr_1fr_1.4fr] lg:py-16">
        <div>
          <p>
            <Logo />
            <span className="sr-only">{locale === "vi" ? site.nameVi : site.name}</span>
          </p>
          <address className="mt-3 max-w-xs not-italic">{locale === "vi" ? site.address.vi : site.address.en}</address>
          <p className="mt-3">{fill(common.openDaily, hours)}</p>
        </div>
        <div>
          <h2 className="text-base text-white">{footer.contact}</h2>
          <ul className="mt-1">
            <li><TrackedLink event="call_click" source="footer" href={site.tel} className={link}>{site.phoneDisplay}</TrackedLink></li>
            <li>
              <TrackedLink event="whatsapp_click" source="footer" href={whatsappLink(common.whatsappGreeting)} className={link}>
                {common.whatsapp}
              </TrackedLink>
            </li>
            {locale === "vi" && (
              <li><TrackedLink event="zalo_click" source="footer" href={site.zalo} className={link}>{common.zalo}</TrackedLink></li>
            )}
            <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-base text-white">{footer.follow}</h2>
          <ul className="mt-1">
            <li><a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className={link}>Facebook</a></li>
            <li><a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a></li>
            <li><a href={site.social.tiktok} target="_blank" rel="noopener noreferrer" className={link}>TikTok</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-base text-white">{footer.info}</h2>
          <ul className="mt-1">
            <li>
              <TrackedLink event="review_click" source="footer" href={site.writeReviewUrl} className={link}>
                {dict.reviews.write}
              </TrackedLink>
            </li>
            <li><Link href={`/${locale}/privacy`} className={link}>{footer.privacy}</Link></li>
            <li><CookieSettingsButton className={link}>{dict.consent.reopen}</CookieSettingsButton></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
