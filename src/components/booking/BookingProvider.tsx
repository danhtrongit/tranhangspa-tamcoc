"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
  type AnchorHTMLAttributes, type ReactNode,
} from "react";
import { X } from "lucide-react";
import type { Dictionary } from "@/i18n/en";
import type { Locale } from "@/i18n/config";
import type { BookableService } from "@/lib/booking/services";
import { site, whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { captureLanding } from "@/lib/attribution";
import TrackedLink from "@/components/analytics/TrackedLink";
import type { BookingFormProps } from "./BookingForm";
import { treatmentLabel } from "./treatmentLabel";
import { useSheet } from "./useSheet";

export type OpenBooking = { serviceId?: string; durationMin?: number; source: string };

type BookingContext = {
  open: (request: OpenBooking) => void;
  preload: () => void;
  /** WhatsApp link with a ready-made message, used before hydration and without JavaScript */
  href: (serviceId?: string, durationMin?: number) => string;
};
const Context = createContext<BookingContext | null>(null);

type FormComponent = (props: BookingFormProps) => ReactNode;

export function BookingProvider({ locale, t, services, children }: {
  locale: Locale; t: Dictionary["booking"]; services: BookableService[]; children: ReactNode;
}) {
  const sheet = useSheet();
  const [request, setRequest] = useState<OpenBooking>({ source: "" });
  // A new session = an empty form with a new booking code. Closing half-way keeps the session.
  const [session, setSession] = useState(0);
  const [finished, setFinished] = useState(false);

  // The form (with all price data) is its own chunk: fetched when the page is idle or a finger goes down.
  const [Form, setForm] = useState<FormComponent | null>(null);
  const [failed, setFailed] = useState(false);
  const preload = useCallback(() => {
    import("./BookingForm").then(
      (m) => { setForm(() => m.default); setFailed(false); },
      () => setFailed(true),
    );
  }, []);

  const { show } = sheet;
  const open = useCallback((next: OpenBooking) => {
    if (finished) {
      setFinished(false);
      setSession((n) => n + 1);
    }
    setRequest({ ...next });
    preload();
    show();
    track("booking_open", next.source);
  }, [finished, preload, show]);

  useEffect(() => {
    captureLanding();
    // Both ways remove the hash again, so the same link works a second time, and leave no history entry
    // without Next's own data: Next cannot restore the page from such an entry.
    const openLink = () => open({ source: "link_booking" });
    const onLoad = () => {
      if (location.hash !== "#booking") return;
      history.replaceState(history.state, "", location.pathname + location.search);
      openLink();
    };
    const onHashChange = () => {
      if (location.hash !== "#booking") return;
      window.addEventListener("popstate", openLink, { once: true });
      history.back();
    };
    // After the router has written its data into this history entry.
    const start = setTimeout(onLoad, 0);
    const idle = setTimeout(preload, 2500);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      clearTimeout(start);
      clearTimeout(idle);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [open, preload]);

  const href = useCallback((serviceId?: string, durationMin?: number) => {
    const service = services.find((s) => s.id === serviceId);
    const what = service ? treatmentLabel(service, durationMin, locale, true) : t.message.undecided;
    return whatsappLink(`${t.message.intro}\n${t.message.treatment}: ${what}`);
  }, [services, t, locale]);

  const context = useMemo(() => ({ open, preload, href }), [open, preload, href]);

  return (
    <Context.Provider value={context}>
      {children}
      <dialog
        ref={sheet.dialogRef}
        aria-labelledby="booking-title"
        onClose={sheet.onClose}
        onClick={(e) => e.target === e.currentTarget && sheet.close()}
        className="group fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none touch-pinch-zoom flex-col justify-end overflow-hidden bg-transparent p-0 text-ink backdrop:bg-ink/60 open:flex md:items-center md:justify-center"
      >
        <div
          ref={sheet.panelRef}
          className="flex max-h-[95%] w-full flex-col overflow-hidden rounded-t-card bg-white shadow-pop group-data-[keyboard]:max-h-full md:max-h-[min(92%,820px)] md:max-w-[560px] md:rounded-card"
        >
          <div className="flex items-start justify-between gap-3 border-b border-line py-1 pl-5 pr-2 sm:pl-6">
            <div className="py-1">
              <h2 id="booking-title" tabIndex={-1} autoFocus className="text-xl outline-none">{t.title}</h2>
              {!finished && <p className="text-[15px] leading-snug text-soft group-data-[keyboard]:hidden">{t.offerNote}</p>}
            </div>
            <button type="button" onClick={sheet.close} aria-label={t.close} className="grid h-11 w-11 shrink-0 place-items-center rounded-ctl hover:bg-shell">
              <X className="h-6 w-6" aria-hidden />
            </button>
          </div>
          {Form ? (
            <Form
              key={session}
              locale={locale}
              t={t}
              services={services}
              request={request}
              onDone={() => setFinished(true)}
              onClose={sheet.close}
            />
          ) : (
            <div className="min-h-[60vh] p-5 sm:p-6" aria-busy={!failed}>
              {failed && (
                <div role="alert">
                  <p>{t.errors.server}</p>
                  <TrackedLink event="whatsapp_click" source="booking_fallback" href={href(request.serviceId, request.durationMin)} className="btn-wa mt-4 w-full">
                    {t.submitWhatsapp}
                  </TrackedLink>
                </div>
              )}
            </div>
          )}
        </div>
      </dialog>
    </Context.Provider>
  );
}

/** Opens the booking sheet. Real link to WhatsApp underneath, so it works before/without JavaScript. */
export function BookButton({ serviceId, durationMin, source, onClick, ...rest }: OpenBooking & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const booking = useContext(Context);
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      {...rest}
      href={booking ? booking.href(serviceId, durationMin) : site.whatsapp}
      onPointerDown={booking?.preload}
      onClick={(e) => {
        onClick?.(e);
        // ctrl/cmd/shift click keeps its normal meaning: open the link
        if (!booking || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        booking.open({ serviceId, durationMin, source });
      }}
    />
  );
}
