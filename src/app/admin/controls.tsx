"use client";

import { useRouter } from "next/navigation";
import { useEffect, useOptimistic, useState, useTransition } from "react";
import type { BookingStatus } from "@/server/bookings";
import { changeStatus, removeBooking, saveNote } from "./actions";

const FAILED = "Chưa lưu được. Kiểm tra mạng rồi thử lại.";

/** Reloads the list every minute while the page is visible, and when the phone is unlocked again. */
export function AutoRefresh() {
  const router = useRouter();
  useEffect(() => {
    const refresh = () => document.visibilityState === "visible" && router.refresh();
    const timer = setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [router]);
  return null;
}

export function StatusButtons({ code, status, options }: { code: string; status: BookingStatus; options: [BookingStatus, string][] }) {
  const [shown, show] = useOptimistic(status);
  const [, startTransition] = useTransition();
  const [error, setError] = useState("");
  const change = (next: BookingStatus) =>
    startTransition(async () => {
      show(next);
      setError("");
      await changeStatus(code, next).catch(() => setError(FAILED));
    });
  return (
    <>
      <div role="group" aria-label="Trạng thái" className="mt-3 flex flex-wrap gap-2">
        {options.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={value === shown} className={`chip ${value === shown ? "chip-on" : ""}`} onClick={() => change(value)}>
            {label}
          </button>
        ))}
      </div>
      <p role="alert" className="font-semibold text-rug">{error}</p>
    </>
  );
}

export function NoteForm({ code, note }: { code: string; note: string }) {
  const [text, setText] = useState(note);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  const save = () =>
    startTransition(async () => {
      await saveNote(code, text).then(() => setMessage("Đã lưu"), () => setMessage(FAILED));
    });
  return (
    <div className="mt-2">
      <label className="label" htmlFor={`note-${code}`}>Ghi chú của spa (khách không thấy)</label>
      <textarea id={`note-${code}`} className="field" rows={2} maxLength={1000} value={text} onChange={(e) => { setText(e.target.value); setMessage(""); }} />
      <div className="mt-2 flex items-center gap-3">
        <button type="button" className="btn-line" disabled={pending} onClick={save}>Lưu ghi chú</button>
        <span role="status">{message}</span>
      </div>
    </div>
  );
}

export function DeleteButton({ code, name }: { code: string; name: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const remove = () => {
    if (!confirm(`Xoá vĩnh viễn lịch ${code} của ${name}? Không thể lấy lại.`)) return;
    startTransition(async () => {
      await removeBooking(code).catch(() => setError(FAILED));
    });
  };
  return (
    <>
      <button type="button" className="link mt-3 min-h-[44px]" disabled={pending} onClick={remove}>Xoá vĩnh viễn lịch này</button>
      <p role="alert" className="font-semibold text-rug">{error}</p>
    </>
  );
}
