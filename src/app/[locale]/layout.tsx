import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import "../globals.css";
import GoogleTag from "@/components/analytics/GoogleTag";
import { BookingProvider } from "@/components/booking/BookingProvider";
import ConsentBanner from "@/components/consent/ConsentBanner";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { MessagesProvider } from "@/components/layout/Messages";
import MobileBar from "@/components/layout/MobileBar";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { bookableServices } from "@/lib/booking/services";
import { pageMetadata } from "@/lib/seo";

const sans = Be_Vietnam_Pro({
  // Only this subset is preloaded. The CSS still covers Vietnamese and latin-ext, fetched when a page uses them.
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-sans",
  display: "swap",
});

type Params = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale, "home") : {};
}

export default async function LocaleLayout({ children, params }: Params & { children: ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={sans.variable}>
      {/* --bar-h: height of the fixed action bar on phones, for anything that must sit above it */}
      <body className="[--bar-h:calc(4.75rem+env(safe-area-inset-bottom))] lg:[--bar-h:0px]">
        <GoogleTag />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-ctl focus:bg-white focus:px-4 focus:py-3 focus:font-bold"
        >
          {dict.common.skipToContent}
        </a>
        <BookingProvider locale={locale} t={dict.booking} services={bookableServices(locale)}>
          <MessagesProvider value={{ locale, notFound: dict.notFound, error: dict.error, prices: dict.hero.seePrices }}>
            <Header locale={locale} nav={dict.nav} book={dict.common.book} />
            <main id="main" tabIndex={-1} className="outline-none">
              {/* Keep this keyed Fragment. When a script arrives in the middle of hydration, React retries the element
                  directly around {children}; with <main> there, it loses its place, reports error #418 and rebuilds the page. */}
              <Fragment key="page">{children}</Fragment>
            </main>
            <Footer locale={locale} dict={dict} />
            <MobileBar common={dict.common} />
          </MessagesProvider>
        </BookingProvider>
        <ConsentBanner locale={locale} t={dict.consent} />
      </body>
    </html>
  );
}
