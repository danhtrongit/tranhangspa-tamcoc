"use client";

import { useState, useEffect, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { serviceCategories } from "@/data/services";
import { site, whatsappLink } from "@/data/site";
import { trackConversion } from "@/lib/gtag";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MailIcon,
  MessengerIcon,
  PhoneIcon,
  WhatsappIcon,
  ZaloIcon,
} from "./icons";
import { Calendar, Users, Clock, FileText, Sparkles } from "lucide-react";

export default function BookingForm({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary["booking"];
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    people: "1",
    notes: "",
  });

  useEffect(() => {
    function applyPrefill(raw: string) {
      if (!raw) return;
      try {
        const decoded = decodeURIComponent(raw);
        if (decoded.includes("service=")) {
          const params = new URLSearchParams(decoded.split("?")[1] || decoded);
          const svc = params.get("service");
          const dur = params.get("duration");
          const price = params.get("price");
          if (svc) {
            let label = svc;
            if (dur && price) label += ` (${dur}' - ${price}k)`;
            else if (dur) label += ` (${dur}')`;
            setForm((f) => ({ ...f, service: label }));
          }
        } else if (decoded.length > 1) {
          setForm((f) => ({ ...f, service: decoded }));
        }
      } catch {}
    }

    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash.includes("?")) {
        applyPrefill(hash.substring(hash.indexOf("?")));
      } else if (window.location.search) {
        applyPrefill(window.location.search);
      }
    }

    function onPrefillEvent(e: Event) {
      const detail = (e as CustomEvent).detail;
      if (detail?.service) {
        let label = detail.service;
        if (detail.duration && detail.price) {
          label += ` (${detail.duration}' - ${detail.price}k)`;
        } else if (detail.duration) {
          label += ` (${detail.duration}')`;
        }
        setForm((f) => ({ ...f, service: label }));
      }
    }

    window.addEventListener("prefill-booking", onPrefillEvent);
    return () => window.removeEventListener("prefill-booking", onPrefillEvent);
  }, []);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function buildMessage() {
    const L = locale === "vi";
    const lines = [
      t.defaultMessage,
      "",
      `${L ? "• Tên" : "• Name"}: ${form.name || "—"}`,
      `${L ? "• Liệu trình" : "• Treatment"}: ${form.service || "—"}`,
      `${L ? "• Ngày" : "• Date"}: ${form.date || "—"}`,
      `${L ? "• Giờ" : "• Time"}: ${form.time || "—"}`,
      `${L ? "• Số khách" : "• Guests"}: ${form.people}`,
      form.notes ? `${L ? "• Ghi chú" : "• Notes"}: ${form.notes}` : "",
      `${L ? "• Liên hệ" : "• Contact"}: ${form.phone || "—"}`,
    ].filter(Boolean);
    return lines.join("\n");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    trackConversion("booking");
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer");
  }

  function sendEmail() {
    trackConversion("booking");
    const subject =
      locale === "vi"
        ? "Yêu cầu đặt lịch - Trần Hằng Spa"
        : "Booking request - Tran Hang Spa";
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(buildMessage())}`;
  }

  const channels = [
    {
      label: t.channels.whatsapp,
      href: whatsappLink(t.defaultMessage),
      className: "bg-[#25D366] text-white hover:bg-[#1EBE5D]",
      icon: <WhatsappIcon className="h-5 w-5" />,
    },
    {
      label: t.channels.call,
      href: site.tel,
      className: "bg-gold-600 text-white hover:bg-gold-700",
      icon: <PhoneIcon className="h-4 w-4" />,
    },
    {
      label: t.channels.zalo,
      href: site.zalo,
      className: "bg-[#0068FF] text-white hover:bg-[#0052cc]",
      icon: <ZaloIcon className="h-5 w-5" />,
    },
    {
      label: t.channels.messenger,
      href: site.messenger,
      className: "bg-[#0084FF] text-white hover:bg-[#006ee6]",
      icon: <MessengerIcon className="h-5 w-5" />,
    },
  ];

  const inputClass =
    "w-full rounded-2xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-gold-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-200 transition-all";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-charcoal";

  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
      {/* Quick channels */}
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-gold-500" />
        <p className="text-xs font-semibold uppercase tracking-widest2 text-gold-700">
          {t.quick}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {channels.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("contact")}
            className={`flex items-center justify-center gap-1.5 rounded-2xl px-3 py-3 text-xs font-semibold transition-all hover:scale-[1.02] shadow-sm ${c.className}`}
          >
            {c.icon}
            {c.label}
          </a>
        ))}
      </div>

      <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-muted">
        <span className="h-px flex-1 bg-line" />
        {t.or}
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bk-name">
              {t.form.name}
            </label>
            <Input
              id="bk-name"
              placeholder={t.form.namePlaceholder}
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              required
              className="rounded-2xl"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="bk-phone">
              {t.form.phone}
            </label>
            <Input
              id="bk-phone"
              placeholder={t.form.phonePlaceholder}
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className="rounded-2xl"
            />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="bk-service">
            {t.form.service}
          </label>
          <select
            id="bk-service"
            className={inputClass}
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
          >
            <option value="">{t.form.servicePlaceholder}</option>
            {form.service &&
              !serviceCategories.some((c) =>
                c.items.some((i) => i.name[locale] === form.service),
              ) && <option value={form.service}>{form.service}</option>}
            {serviceCategories.map((c) => (
              <optgroup key={c.id} label={c.name[locale]}>
                {c.items.map((item) => (
                  <option key={item.id} value={item.name[locale]}>
                    {item.name[locale]}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="bk-date">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3 text-gold-600" />
                {t.form.date}
              </span>
            </label>
            <input
              id="bk-date"
              type="date"
              className={inputClass}
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="bk-time">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3 text-gold-600" />
                {t.form.time}
              </span>
            </label>
            <input
              id="bk-time"
              type="time"
              className={inputClass}
              value={form.time}
              onChange={(e) => update("time", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="bk-people">
              <span className="inline-flex items-center gap-1">
                <Users className="h-3 w-3 text-gold-600" />
                {t.form.people}
              </span>
            </label>
            <select
              id="bk-people"
              className={inputClass}
              value={form.people}
              onChange={(e) => update("people", e.target.value)}
            >
              {["1", "2", "3", "4", "5", "6+"].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="bk-notes">
            <span className="inline-flex items-center gap-1">
              <FileText className="h-3 w-3 text-gold-600" />
              {t.form.notes}
            </span>
          </label>
          <textarea
            id="bk-notes"
            rows={3}
            className={inputClass}
            placeholder={t.form.notesPlaceholder}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button
            type="submit"
            className="flex-1 bg-[#25D366] text-white hover:bg-[#1EBE5D] h-12 text-sm font-semibold shadow-md gap-2"
          >
            <WhatsappIcon className="h-5 w-5" />
            {t.form.submitWhatsapp}
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={sendEmail}
            className="flex-1 h-12 ring-1 ring-line text-ink hover:bg-white gap-2"
          >
            <MailIcon className="h-4 w-4" />
            {t.form.submit}
          </Button>
        </div>
      </form>
    </div>
  );
}
