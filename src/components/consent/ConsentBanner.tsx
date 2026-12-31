"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { OPEN_CONSENT_EVENT, readConsent, saveConsent, type Consent } from "@/lib/consent";

type View = "closed" | "ask" | "choose";
const NONE: Consent = { analytics: false, ads: false };

/**
 * Small cookie panel. It never blocks the page: it sits above the mobile action bar (--bar-h, set in the layout), takes no focus
 * by itself, and stays below any open <dialog>. Shown on the first visit, or again from the footer.
 */
export default function ConsentBanner({ locale, t }: { locale: Locale; t: Dictionary["consent"] }) {
  const [view, setView] = useState<View>("closed");
  const [choice, setChoice] = useState<Consent>(NONE);
  const panel = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!readConsent()) setView("ask");
    const reopen = () => {
      opener.current = document.activeElement as HTMLElement | null;
      moveFocus.current = true;
      setChoice(readConsent() ?? NONE);
      setView("choose");
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  // Keep the end of the page and focused links reachable while the panel covers the bottom edge.
  useEffect(() => {
    if (view === "closed" || !panel.current) return;
    if (moveFocus.current) panel.current.focus({ preventScroll: true });
    moveFocus.current = false;
    const space = `${Math.ceil(window.innerHeight - panel.current.getBoundingClientRect().top) + 12}px`;
    document.body.style.setProperty("--consent-h", space); // the footer grows by this much
    document.documentElement.style.scrollPaddingBottom = space;
    return () => {
      document.body.style.removeProperty("--consent-h");
      document.documentElement.style.scrollPaddingBottom = "";
    };
  }, [view]);

  const close = useCallback(() => {
    setView("closed");
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }, []);

  const decide = (c: Consent) => {
    saveConsent(c);
    close();
  };

  if (view === "closed") return null;

  const option = "flex min-h-[44px] items-center justify-between gap-4 border-t border-line py-2.5";
  const button = "btn-line min-h-[44px] flex-1 whitespace-nowrap px-1.5 text-[15px]";

  return (
    <section
      ref={panel}
      tabIndex={-1}
      aria-labelledby="consent-title"
      onKeyDown={(e) => {
        // Escape only closes when a choice already exists; it never counts as an answer.
        if (e.key === "Escape" && readConsent()) close();
      }}
      className="fixed inset-x-2 bottom-[calc(var(--bar-h,0px)+8px)] z-40 max-h-[calc(100dvh-var(--bar-h,0px)-16px)] overflow-y-auto rounded-card border border-line bg-white p-3 text-[15px] leading-snug shadow-pop outline-none sm:left-4 sm:right-auto sm:w-[26rem] lg:bottom-6 lg:left-auto lg:right-6 lg:p-5 print:hidden"
    >
      <h2 id="consent-title" className={view === "ask" ? "sr-only" : "text-lg"}>
        {t.title}
      </h2>
      <p className={view === "choose" ? "mt-1" : "text-sm leading-snug"}>
        {t.body}{" "}
        <Link href={`/${locale}/privacy`} className="link -my-3 inline-block whitespace-nowrap py-3">
          {t.privacyLink}
        </Link>
      </p>

      {view === "ask" ? (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button type="button" className={button} onClick={() => decide({ analytics: true, ads: true })}>
            {t.accept}
          </button>
          <button type="button" className={button} onClick={() => decide(NONE)}>
            {t.decline}
          </button>
          <button
            type="button"
            className="btn flex-1 whitespace-nowrap px-1 text-[15px] underline decoration-2 underline-offset-4 hover:bg-shell"
            onClick={() => {
              moveFocus.current = true;
              setView("choose");
            }}
          >
            {t.settings}
          </button>
        </div>
      ) : (
        <>
          <div className="mt-3">
            <div className={option}>
              <p>
                <strong className="block">{t.necessary}</strong>
                <span className="text-soft">{t.necessaryBody}</span>
              </p>
            </div>
            {(["analytics", "ads"] as const).map((key) => (
              <label key={key} className={`${option} cursor-pointer`}>
                <span>
                  <strong className="block">{t[key]}</strong>
                  <span className="text-soft">{t[`${key}Body`]}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={choice[key]}
                  onChange={(e) => setChoice({ ...choice, [key]: e.target.checked })}
                  className="relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-[#8C8076] transition-colors before:absolute before:left-1 before:top-1 before:h-5 before:w-5 before:rounded-full before:bg-white before:transition-transform checked:bg-leaf checked:before:translate-x-5 forced-colors:appearance-auto"
                />
              </label>
            ))}
          </div>
          <button type="button" className="btn-line mt-2 w-full" onClick={() => decide(choice)}>
            {t.save}
          </button>
        </>
      )}
    </section>
  );
}
