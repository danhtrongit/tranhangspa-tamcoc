"use client";

import { Check, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { localeNames, locales, type Locale } from "@/i18n/config";

/** Native <details>, so it opens even before JavaScript has loaded. */
export default function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const rest = usePathname().split("/").slice(2).join("/");

  useEffect(() => {
    const close = (e: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        el.querySelector("summary")?.focus();
      } else if (el.contains(e.target as Node)) return;
      el.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-0.5 rounded-ctl pl-2.5 pr-1.5 text-base font-semibold hover:bg-shell [&::-webkit-details-marker]:hidden">
        <span className="sr-only">{label}: {localeNames[locale]}</span>
        <span aria-hidden="true">{locale.toUpperCase()}</span>
        <ChevronDown aria-hidden="true" className="h-5 w-5 group-open:rotate-180" />
      </summary>
      <ul className="absolute right-0 top-full mt-1 w-48 rounded-ctl border border-line bg-white py-1 shadow-pop">
        {locales.map((l) => (
          <li key={l}>
            <a
              href={`/${l}${rest ? `/${rest}` : ""}`}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              onClick={(e) => {
                // This is a full page load: pass the landing query on, so the ad or campaign is not forgotten.
                e.currentTarget.search = window.__thspaLanding ?? "";
                document.cookie = `NEXT_LOCALE=${l}; Path=/; Max-Age=31536000; SameSite=Lax`;
              }}
              className="flex min-h-[48px] items-center justify-between px-4 hover:bg-shell aria-[current]:font-bold"
            >
              {localeNames[l]}
              {l === locale && <Check aria-hidden="true" className="h-5 w-5" />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
