import Link from "next/link";
import { spaNow } from "@/lib/booking/time";
import { countNew, listBookings, type BookingView } from "@/server/bookings";
import { telegramConfigured } from "@/server/notify";
import AdminHeader from "./AdminHeader";
import BookingCard from "./BookingCard";
import { AutoRefresh } from "./controls";
import { requireSession } from "./session";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 50;
const tabs: [BookingView, string][] = [["today", "Hôm nay"], ["upcoming", "Sắp tới"], ["all", "Tất cả"]];

export default async function BookingsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireSession();
  const params = await searchParams;
  const query = String(params.q ?? "").slice(0, 100).trim();
  const view = query ? "all" : tabs.find(([id]) => id === params.view)?.[0] ?? "today";
  const limit = Math.min(Math.max(Number(params.n) || PAGE_SIZE, PAGE_SIZE), 2000);
  const rows = listBookings(view, query, limit + 1);
  const waiting = countNew();

  return (
    <>
      <AutoRefresh />
      <AdminHeader current="bookings" />
      <main className="mx-auto max-w-2xl pb-16">
        <div className="px-4 pt-5">
          <h1 className="h3"><span role="status">{waiting ? `${waiting} lịch mới cần trả lời` : "Không có lịch mới"}</span></h1>
          {!telegramConfigured() && (
            <p className="mt-1 text-[15px] text-soft">Chưa bật báo qua Telegram: hãy mở trang này thường xuyên để xem lịch mới.</p>
          )}
          <form action="/admin" role="search" className="mt-4 flex gap-2">
            <input type="search" name="q" defaultValue={query} aria-label="Tìm tên, mã hoặc số điện thoại" placeholder="Tên, mã, số điện thoại" className="field min-w-0 flex-1" />
            <button className="btn-line">Tìm</button>
          </form>
          <nav aria-label="Lọc theo ngày" className="mt-3 flex flex-wrap gap-2">
            {tabs.map(([id, label]) => (
              <Link key={id} href={id === "today" ? "/admin" : `/admin?view=${id}`} aria-current={id === view ? "page" : undefined} className={`chip ${id === view ? "chip-on" : ""}`}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        {rows.length ? (
          <ul className="mt-4 border-t border-line">
            {rows.slice(0, limit).map((b) => <BookingCard key={b.code} b={b} today={spaNow().date} />)}
          </ul>
        ) : (
          <p className="px-4 py-8">{query ? `Không tìm thấy "${query}".` : "Chưa có lịch nào."}</p>
        )}
        <div className="px-4 pt-4">
          {rows.length > limit && (
            <Link className="btn-line" scroll={false} href={{ pathname: "/admin", query: { view, ...(query && { q: query }), n: limit + PAGE_SIZE } }}>Xem thêm</Link>
          )}
        </div>
      </main>
    </>
  );
}
