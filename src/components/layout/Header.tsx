import Link from "next/link";
import { BookButton } from "@/components/booking/BookingProvider";
import HashLink from "@/components/layout/HashLink";
import LanguageMenu from "@/components/layout/LanguageMenu";
import Logo from "@/components/layout/Logo";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";

const link = "flex min-h-[44px] items-center whitespace-nowrap rounded-ctl px-2.5 text-base max-[350px]:px-1.5 font-semibold hover:bg-shell lg:px-3.5";

export default function Header({ locale, nav, book }: { locale: Locale; nav: Dictionary["nav"]; book: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container flex h-14 items-center gap-1 lg:h-[72px]">
        <HashLink
          href={`/${locale}`}
          className="mr-auto flex min-h-[44px] shrink-0 items-center"
        >
          <Logo />
          <span className="sr-only">{locale === "vi" ? site.nameVi : site.name}</span>
        </HashLink>
        <nav aria-label={nav.menu} className="flex items-center">
          <Link href={`/${locale}/services`} className={link}>{nav.prices}</Link>
          <HashLink href={`/${locale}#reviews`} className={`${link} max-lg:hidden`}>{nav.reviews}</HashLink>
          <HashLink href={`/${locale}#contact`} className={`${link} max-lg:hidden`}>{nav.findUs}</HashLink>
        </nav>
        <LanguageMenu locale={locale} label={nav.language} />
        <BookButton source="header" className="btn-book ml-3 max-lg:hidden">{book}</BookButton>
      </div>
    </header>
  );
}
