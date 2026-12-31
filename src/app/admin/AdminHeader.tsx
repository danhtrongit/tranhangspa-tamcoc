import Link from "next/link";
import { logout } from "./actions";

export default function AdminHeader({ current }: { current: "bookings" | "stats" }) {
  const link = (page: typeof current) =>
    `inline-flex min-h-[44px] items-center font-bold ${page === current ? "underline decoration-4 underline-offset-8" : ""}`;
  return (
    <header className="bg-sun">
      <nav aria-label="Quản lý" className="mx-auto flex max-w-2xl items-center gap-5 px-4 py-2">
        <Link href="/admin" className={link("bookings")} aria-current={current === "bookings" ? "page" : undefined}>Đặt lịch</Link>
        <Link href="/admin/stats" className={link("stats")} aria-current={current === "stats" ? "page" : undefined}>Số liệu</Link>
        <form action={logout} className="ml-auto">
          <button className="min-h-[44px] text-[15px] font-semibold">Đăng xuất</button>
        </form>
      </nav>
    </header>
  );
}
