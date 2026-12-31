"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode, type SelectHTMLAttributes } from "react";
import { flushSync } from "react-dom";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { WhatsappIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/en";
import { intlLocale, type Locale } from "@/i18n/config";
import { getQuote, MAX_GUESTS, OFFER_PERCENT, offerApplies, type BookingChannel } from "@/data/offer";
import { whatsappLink } from "@/data/site";
import { track } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { fill, formatMinutes, formatVnd } from "@/lib/format";
import type { BookableService } from "@/lib/booking/services";
import { addDays, dateValue, dayButton, spaNow, timeSlots } from "@/lib/booking/time";
import { BOOKING_LIMITS, newBookingCode, type BookingInput } from "@/lib/booking/types";
import type { OpenBooking } from "./BookingProvider";
import { sendQuietly, sendRequest } from "./send";
import { treatmentLabel } from "./treatmentLabel";

export type BookingFormProps = {
  locale: Locale;
  t: Dictionary["booking"];
  services: BookableService[];
  request: OpenBooking;
  onDone: () => void;
  onClose: () => void;
};

type FieldName = "date" | "time" | "name" | "contact";
type Day = "today" | "tomorrow" | "other";
type Done = { channel: BookingChannel; code: string; contact: string; link: string; summary: [string, string][] };

/** 60 minutes when the treatment has it, otherwise the closest length. */
const usualDuration = (service?: BookableService) =>
  service?.durations?.reduce((a, b) => (Math.abs(b.min - 60) < Math.abs(a.min - 60) ? b : a)).min ?? null;

const field = "field aria-[invalid=true]:border-rug aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-rug";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v: string) => /^[+\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7;

const formatDate = (date: string, locale: Locale, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(intlLocale[locale], { ...options, timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

export default function BookingForm({ locale, t, services, request, onDone, onClose }: BookingFormProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const tapped = useRef(false);

  /** Last thing we tried to send: resending the same booking (also on the other channel) keeps its code, a changed one gets a new code. */
  const attempt = useRef({ code: "", details: "" });
  /** Stops a double tap that arrives before React has re-rendered */
  const submitted = useRef(false);
  const [now, setNow] = useState(() => new Date());
  const [channel, setChannel] = useState<BookingChannel>("whatsapp");
  const [serviceId, setServiceId] = useState("");
  const [durationMin, setDurationMin] = useState<number | null>(null);
  /** Today or tomorrow as a real date, so it stays the same day when midnight passes */
  const [nearDate, setNearDate] = useState(() => {
    const { date } = spaNow();
    return timeSlots(date, null).length ? date : addDays(date, 1);
  });
  /** "Another day" is chosen, and what its date field says */
  const [useOther, setUseOther] = useState(false);
  const [otherDate, setOtherDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [extra, setExtra] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Done | null>(null);

  const today = spaNow(now).date;
  const tomorrow = addDays(today, 1);
  const lastDay = addDays(today, BOOKING_LIMITS.daysAhead);
  const day = useOther ? "other" : dayButton(nearDate, today);
  const date = useOther ? dateValue(otherDate) : day ? nearDate : "";
  const service = services.find((s) => s.id === serviceId);
  const slots = date ? timeSlots(date, durationMin, now) : [];
  const pickedTime = slots.includes(time) ? time : ""; // a slot can expire, or not fit a longer treatment
  const quote = getQuote(serviceId, durationMin, guests, channel);

  function chooseService(nextId: string, minutes?: number) {
    const next = services.find((s) => s.id === nextId);
    const has = (min?: number | null) => next?.durations?.some((d) => d.min === min);
    setServiceId(next ? nextId : "");
    setDurationMin((current) => (has(minutes) ? minutes! : has(current) ? current : usualDuration(next)));
    return next;
  }

  // Every opening: refresh the clock, and take over the treatment that was tapped (if any).
  useEffect(() => {
    const at = new Date();
    setNow(at);
    if (!request.serviceId) return;
    const next = chooseService(request.serviceId, request.durationMin);
    const minutes = request.durationMin ?? usualDuration(next);
    // Too late today for this treatment: start on tomorrow instead of on an empty list.
    const first = spaNow(at).date;
    if (!timeSlots(first, minutes, at).length) setNearDate((d) => (d === first ? addDays(first, 1) : d));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const clearError = (field: FieldName) => setErrors(({ [field]: _, ...rest }) => rest);

  function showErrors(next: Partial<Record<FieldName, string>>) {
    flushSync(() => setErrors(next));
    formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }

  function validate(): boolean {
    const at = new Date();
    setNow(at);
    const next: Partial<Record<FieldName, string>> = {};
    if (!date || date < today || date > lastDay) next.date = t.errors.date;
    else if (!pickedTime || !timeSlots(date, durationMin, at).includes(pickedTime)) next.time = t.errors.time;
    if (!name.trim()) next.name = t.errors.name;
    if (channel === "request" && !isEmail(contact.trim()) && !isPhone(contact.trim())) next.contact = t.errors.contact;
    showErrors(next);
    return !Object.keys(next).length;
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (submitted.current) return;
    setFailure("");
    if (!validate()) return;

    const m = t.message;
    const price = quote && formatVnd(quote.total, locale);
    const details = JSON.stringify([serviceId, durationMin, date, pickedTime, guests, name.trim(), contact.trim(), notes.trim()]);
    if (attempt.current.details !== details) attempt.current = { code: newBookingCode(), details };
    const { code } = attempt.current;

    const summary: [string, string][] = [
      [m.treatment, service ? treatmentLabel(service, durationMin, locale) : m.undecided],
      [m.when, `${formatDate(date, locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}, ${pickedTime}`],
      [m.guests, String(guests)],
      [m.name, name.trim()],
    ];
    if (notes.trim()) summary.push([m.notes, notes.trim()]);
    if (quote && price) {
      const amount = quote.isFrom ? fill(t.fromPrice, { price }) : price;
      summary.push([m.total, quote.discountPercent ? `${amount} (${fill(t.discountLine, { percent: quote.discountPercent })})` : amount]);
    } else if (offerApplies(guests, channel)) {
      summary.push([m.total, fill(m.offerOnly, { percent: OFFER_PERCENT })]);
    }
    const lines = [...summary, [m.code, code]];
    if (service) lines[0] = [m.treatment, treatmentLabel(service, durationMin, locale, true)];
    const message = [m.intro, ...lines.map(([label, value]) => `${label}: ${value}`)].join("\n");

    const booking: BookingInput = {
      code, locale, channel, serviceId: serviceId || null, durationMin, date, time: pickedTime, guests,
      name: name.trim(), contact: channel === "request" ? contact.trim() : undefined, notes: notes.trim() || undefined,
      source: request.source, attribution: getAttribution(), extra,
    };
    const result: Done = { channel, code, contact: contact.trim(), link: whatsappLink(message), summary };
    const finish = () => {
      setDone(result);
      onDone();
    };
    const conversion = { transactionId: code, value: quote ? quote.total * 1000 : undefined };

    submitted.current = true;
    if (channel === "whatsapp") {
      // Everything here is synchronous: iOS Safari only opens WhatsApp directly inside the tap.
      sendQuietly(booking);
      track("booking_submit", request.source, conversion);
      const opened = window.open(result.link, "_blank");
      if (opened) opened.opener = null;
      else window.location.href = result.link;
      finish();
      return;
    }

    setSending(true);
    void sendRequest(booking).then((response) => {
      setSending(false);
      if (response.ok) {
        track("booking_submit", request.source, conversion);
        finish();
        return;
      }
      submitted.current = false;
      const wrong = (["date", "time", "name", "contact"] as const).filter((f) => response.fields?.includes(f));
      if (response.error === "rate_limited") setFailure(t.errors.rateLimited);
      else if (response.error === "invalid" && wrong.length) showErrors(Object.fromEntries(wrong.map((f) => [f, t.errors[f]])));
      else setFailure(t.errors.server);
    });
  }

  if (done) return <DonePanel t={t} done={done} onClose={onClose} />;

  const invalid = (field: FieldName) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${id}-${field}-error` } : {};
  const error = (field: FieldName) =>
    errors[field] && <p id={`${id}-${field}-error`} className="mt-1.5 text-[15px] font-semibold text-rug">{errors[field]}</p>;

  const categories = [...new Set(services.map((s) => s.category))];
  const days: [Day, string, string][] = [
    ["today", t.today, today],
    ["tomorrow", t.tomorrow, tomorrow],
    ["other", t.otherDay, dateValue(otherDate)],
  ];
  const price = quote && formatVnd(quote.total, locale);

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="min-h-0 overflow-y-auto overscroll-contain">
      <div className="space-y-4 px-5 pb-5 pt-3.5 sm:px-6">
        <div>
          <label htmlFor={`${id}-treatment`} className="label">{t.treatment}</label>
          <Select id={`${id}-treatment`} value={serviceId} onChange={(e) => chooseService(e.target.value)}>
            <option value="">{t.helpMeChoose}</option>
            {categories.map((category) => (
              <optgroup key={category} label={category}>
                {services.filter((s) => s.category === category).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </optgroup>
            ))}
          </Select>
        </div>

        {service?.durations && (
          <fieldset>
            <legend className="label">{t.duration}</legend>
            <div className="grid grid-cols-3 gap-2">
              {service.durations.map((d) => (
                <Choice key={d.min} name={`${id}-duration`} checked={d.min === durationMin} onChange={() => setDurationMin(d.min)}>
                  <span>{formatMinutes(d.min, locale)}</span>
                  <span className="font-normal tabular-nums">{formatVnd(d.price, locale)}</span>
                </Choice>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend className="label">{t.day}</legend>
          <div className="grid grid-cols-3 gap-2">
            {days.map(([value, label, itsDate]) => (
              <Choice
                key={value}
                name={`${id}-day`}
                checked={day === value}
                onPointerDown={() => { tapped.current = true; }}
                onChange={() => {
                  clearError("date");
                  flushSync(() => {
                    setUseOther(value === "other");
                    if (value !== "other") setNearDate(itsDate);
                  });
                  // Tapped: open the calendar right away. Arrow keys: leave the focus where it is.
                  if (value === "other" && tapped.current) openPicker(dateRef.current);
                  tapped.current = false;
                }}
              >
                <span>{label}</span>
                {itsDate && <span className="font-normal">{formatDate(itsDate, locale, { day: "numeric", month: "short" })}</span>}
              </Choice>
            ))}
          </div>
          {day === "other" && (
            <input
              ref={dateRef}
              type="date"
              aria-label={t.otherDay}
              value={otherDate}
              min={today}
              max={lastDay}
              onClick={(e) => openPicker(e.currentTarget)}
              onChange={(e) => { setOtherDate(e.target.value); clearError("date"); }}
              className={`${field} mt-2 min-w-0 appearance-none`}
              {...invalid("date")}
            />
          )}
          {error("date")}
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${id}-time`} className="label">{t.time}</label>
            <Select
              id={`${id}-time`}
              value={pickedTime}
              disabled={!slots.length}
              onChange={(e) => { setTime(e.target.value); clearError("time"); }}
              {...invalid("time")}
            >
              <option value="" disabled>--:--</option>
              {slots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
            </Select>
          </div>
          <div role="group" aria-labelledby={`${id}-guests`}>
            <span id={`${id}-guests`} className="label">{t.guests}</span>
            <div className="flex min-h-[48px] items-stretch overflow-hidden rounded-ctl border border-[#8C8076]">
              <StepButton label={t.fewerGuests} disabled={guests <= 1} onClick={() => setGuests(guests - 1)}><Minus className="h-5 w-5" aria-hidden /></StepButton>
              <output aria-live="polite" className="grid flex-1 place-items-center font-bold tabular-nums">{guests}</output>
              <StepButton label={t.moreGuests} disabled={guests >= MAX_GUESTS} onClick={() => setGuests(guests + 1)}><Plus className="h-5 w-5" aria-hidden /></StepButton>
            </div>
          </div>
          <div className="col-span-2 -mt-1.5 text-[15px] empty:hidden" aria-live="polite">
            {date && !slots.length
              ? <p className="font-semibold text-rug">{t.noSlots}</p>
              : errors.time
                ? error("time")
                : now.getTimezoneOffset() !== -420 && <p className="text-soft">{t.timeHint}</p>}
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-name`} className="label">{t.name}</label>
          <input
            id={`${id}-name`}
            className={field}
            autoComplete="name"
            autoCapitalize="words"
            maxLength={BOOKING_LIMITS.name}
            value={name}
            onChange={(e) => { setName(e.target.value); clearError("name"); }}
            {...invalid("name")}
          />
          {error("name")}
        </div>

        {channel === "request" && (
          <div>
            <label htmlFor={`${id}-contact`} className="label">{t.contact}</label>
            <input
              ref={contactRef}
              id={`${id}-contact`}
              className={field}
              autoComplete="email"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={BOOKING_LIMITS.contact}
              value={contact}
              onChange={(e) => { setContact(e.target.value); clearError("contact"); }}
              aria-describedby={`${id}-contact-hint`}
              {...invalid("contact")}
            />
            {error("contact")}
            <p id={`${id}-contact-hint`} className="mt-1.5 text-[15px] text-soft">{t.contactHint}</p>
          </div>
        )}

        <div>
          <label htmlFor={`${id}-notes`} className="label">{t.notes}</label>
          <textarea
            id={`${id}-notes`}
            className="field resize-none"
            rows={2}
            maxLength={BOOKING_LIMITS.notes}
            placeholder={t.notesPlaceholder}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <p className="text-[15px] leading-snug text-soft">
          {t.payAtSpa} {t.privacyNote}{" "}
          <a href={`/${locale}/privacy`} target="_blank" className="-my-3 inline-block py-3 underline underline-offset-2 hover:text-ink">{t.privacyLink}</a>
        </p>

        {/* Honeypot: people never see it, bots fill it in. A plain name, so that autofill and password managers leave it alone. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <input name="extra" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" value={extra} onChange={(e) => setExtra(e.target.value)} />
        </div>
      </div>

      <div className="sticky bottom-0 z-10 border-t border-line bg-white px-5 pb-[env(safe-area-inset-bottom)] pt-3 group-data-[keyboard]:static sm:px-6 [@media(max-height:480px)]:static">
        {quote && price && (
          <div className="mb-2.5 flex items-baseline justify-between gap-3">
            <span className="font-bold">{t.total}</span>
            <span className="text-right leading-snug">
              {quote.discountPercent > 0 && (
                <s className="mr-2 text-[15px] tabular-nums text-soft">{formatVnd(quote.subtotal, locale)}</s>
              )}
              <span className="price text-xl">{quote.isFrom ? fill(t.fromPrice, { price }) : price}</span>
              {quote.discountPercent > 0 && (
                <span className="block text-[15px] font-semibold text-leaf">
                  {fill(t.discountLine, { percent: quote.discountPercent })}
                </span>
              )}
              {quote.isFrom && <span className="block text-[15px] text-soft">{t.priceFrom}</span>}
            </span>
          </div>
        )}
        <div role="alert">
          {failure && <p className="mb-2.5 rounded-ctl bg-rug-light px-3 py-2 text-[15px] font-semibold text-rug-dark">{failure}</p>}
        </div>
        <button type="submit" aria-disabled={sending} className={`${channel === "whatsapp" ? "btn-wa" : "btn-book"} w-full aria-disabled:opacity-70`}>
          {channel === "whatsapp" && <WhatsappIcon className="h-5 w-5" aria-hidden />}
          {channel === "whatsapp" ? t.submitWhatsapp : sending ? t.sending : t.submitRequest}
        </button>
        <div className="text-center">
          <button
            type="button"
            disabled={sending}
            className="min-h-[44px] px-3 text-[15px] font-semibold underline underline-offset-4"
            onClick={() => {
              setFailure("");
              clearError("contact");
              flushSync(() => setChannel(channel === "whatsapp" ? "request" : "whatsapp"));
              contactRef.current?.focus();
            }}
          >
            {channel === "whatsapp" ? t.noWhatsapp : t.useWhatsapp}
          </button>
        </div>
      </div>
    </form>
  );
}

function openPicker(input: HTMLInputElement | null) {
  try {
    input?.showPicker();
  } catch {
    input?.focus();
  }
}

function Select({ children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={`${field} appearance-none truncate pr-10 disabled:bg-shell disabled:text-soft`}>{children}</select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2" aria-hidden />
    </div>
  );
}

/** A radio button that looks like a chip. */
function Choice({ name, checked, onChange, onPointerDown, children }: {
  name: string; checked: boolean; onChange: () => void; onPointerDown?: () => void; children: ReactNode;
}) {
  return (
    <label
      onPointerDown={onPointerDown}
      className={`chip min-h-[52px] cursor-pointer flex-col px-1 py-1 text-center leading-tight has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${checked ? "chip-on" : ""}`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  );
}

function StepButton({ label, children, ...props }: { label: string; disabled: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} {...props} className="grid w-11 shrink-0 place-items-center hover:bg-shell disabled:text-[#B5ABA0]">
      {children}
    </button>
  );
}

function DonePanel({ t, done, onClose }: { t: Dictionary["booking"]; done: Done; onClose: () => void }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus(), []);
  const copy = done.channel === "whatsapp" ? t.doneWhatsapp : t.doneRequest;
  return (
    <div className="pb-safe min-h-0 overflow-y-auto overscroll-contain px-5 pt-5 sm:px-6">
      <div role="status">
        <h3 ref={titleRef} tabIndex={-1} className="text-2xl font-extrabold outline-none">{copy.title}</h3>
        <p className="mt-2">{fill(copy.body, { contact: done.contact })}</p>
      </div>
      <dl className="mt-5 border-y border-line py-3 text-base">
        {[...done.summary, [t.codeLabel, done.code]].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 py-1">
            <dt className="shrink-0 text-soft">{label}</dt>
            <dd className="min-w-0 break-words text-right font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 grid gap-2.5 pb-3">
        {done.channel === "whatsapp" && (
          // Not a TrackedLink: this visit is already counted as a booking, a second conversion would skew Google Ads.
          <a href={done.link} target="_blank" rel="noopener noreferrer" className="btn-wa">
            <WhatsappIcon className="h-5 w-5" aria-hidden />
            {t.doneWhatsapp.openAgain}
          </a>
        )}
        <button type="button" onClick={onClose} className="btn-line">{t.close}</button>
      </div>
    </div>
  );
}
