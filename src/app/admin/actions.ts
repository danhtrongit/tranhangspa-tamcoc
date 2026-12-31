"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { BOOKING_CODE } from "@/lib/booking/types";
import { SESSION_COOKIE, SESSION_DAYS, createSession, loginEnabled, tryLogin } from "@/server/auth";
import { STATUSES, deleteBooking, setBookingStatus, setStaffNote, type BookingStatus } from "@/server/bookings";
import { clientKey } from "@/server/http";
import { cleanText } from "@/server/text";
import { requireSession } from "./session";

// Next.js refuses server actions whose Origin is another site, and the cookie is SameSite=Strict.

const cookieOptions = { path: "/admin", httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production" } as const;

/** Returns an error message, or redirects to the list. */
export async function login(_previous: string | null, form: FormData): Promise<string | null> {
  if (!loginEnabled()) return "Đăng nhập đang tắt.";
  const result = tryLogin(clientKey(await headers()), String(form.get("password") ?? ""));
  if (result === "limited") return "Thử quá nhiều lần. Vui lòng đợi 15 phút.";
  if (result === "wrong") return "Mật khẩu không đúng.";
  (await cookies()).set(SESSION_COOKIE, createSession(), { ...cookieOptions, maxAge: SESSION_DAYS * 86_400 });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).set(SESSION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
  redirect("/admin/login");
}

export async function changeStatus(code: string, status: BookingStatus) {
  await requireSession();
  if (!BOOKING_CODE.test(code) || !STATUSES.includes(status)) throw new Error("Invalid input");
  setBookingStatus(code, status);
  revalidatePath("/admin");
}

export async function saveNote(code: string, note: string) {
  await requireSession();
  if (!BOOKING_CODE.test(code)) throw new Error("Invalid input");
  setStaffNote(code, cleanText(note, true).slice(0, 1000));
  revalidatePath("/admin");
}

export async function removeBooking(code: string) {
  await requireSession();
  if (!BOOKING_CODE.test(code)) throw new Error("Invalid input");
  deleteBooking(code);
  revalidatePath("/admin");
}
