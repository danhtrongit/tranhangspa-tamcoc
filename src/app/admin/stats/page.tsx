import Link from "next/link";
import type { EventType } from "@/lib/analytics";
import { countBookings, type BookingStatus, type Count } from "@/server/bookings";
import { countEvents, type EventCounts } from "@/server/events";
import { buttonName, languageName, statusLabels, treatmentName } from "@/server/labels";
import AdminHeader from "../AdminHeader";
import { requireSession } from "../session";

export const dynamic = "force-dynamic";

const columns: [EventType, string][] = [
  ["whatsapp_click", "WhatsApp"], ["call_click", "Gọi"], ["directions_click", "Chỉ đường"], ["booking_submit", "Đặt lịch"],
];
const moreColumns: [EventType, string][] = [["zalo_click", "Zalo"], ["review_click", "Xem đánh giá"], ["booking_open", "Mở form đặt lịch"]];

export default async function StatsPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  await requireSession();
  const days = (await searchParams).days === "30" ? 30 : 7;
  const taps = countEvents("total", days)[0] ?? { label: null };
  const byStatus = countBookings("status", days);

  return (
    <>
      <AdminHeader current="stats" />
      <main className="mx-auto max-w-2xl px-4 pb-16 pt-5">
        <h1 className="h3">Số liệu {days} ngày qua</h1>
        <nav aria-label="Khoảng thời gian" className="mt-3 flex gap-2">
          {[7, 30].map((d) => (
            <Link key={d} href={`/admin/stats?days=${d}`} aria-current={d === days ? "page" : undefined} className={`chip ${d === days ? "chip-on" : ""}`}>{d} ngày</Link>
          ))}
        </nav>

        <CountTable title="Lịch đặt nhận được" rows={byStatus} name={(s) => statusLabels[s as BookingStatus]} total />
        <CountTable title="Khách bấm trên website" rows={[...columns.slice(0, 3), ...moreColumns].map(([type, label]) => ({ label, n: taps[type] ?? 0 }))} name={(l) => l} />
        <EventTable title="Khách đến từ đâu" rows={countEvents("traffic", days)} empty="Vào thẳng hoặc không rõ" />
        <EventTable title="Nút nào được bấm" rows={countEvents("button", days)} empty="?" name={buttonName} />
        <CountTable title="Dịch vụ được đặt" rows={countBookings("service_id", days)} name={(id) => treatmentName(id) ?? id} empty="Chưa chọn, cần tư vấn" />
        <CountTable title="Ngôn ngữ của khách đặt" rows={countBookings("locale", days)} name={languageName} />

        <h2 className="h3 mt-10">Tải dữ liệu</h2>
        <p className="mt-2"><a className="link" href="/admin/export">Tất cả lịch đặt (CSV, mở bằng Excel)</a></p>
        <p className="mt-3"><a className="link" href="/admin/export?type=ads">Khách đã đến từ quảng cáo (CSV cho Google Ads)</a></p>
        <p className="mt-2 text-[15px] text-soft">File đầu có tên và số điện thoại của khách: đừng gửi cho người ngoài spa.</p>
      </main>
    </>
  );
}

const num = "py-2 pl-3 text-right tabular-nums";

function CountTable({ title, rows, name, empty = "?", total }: { title: string; rows: Count[]; name: (label: string) => string; empty?: string; total?: boolean }) {
  return (
    <section className="mt-9">
      <h2 className="h3">{title}</h2>
      {rows.length === 0 ? <p className="mt-2 text-soft">Chưa có dữ liệu.</p> : (
        <table className="mt-2 w-full">
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-line">
                <th scope="row" className="py-2 text-left font-normal">{r.label === null ? empty : name(r.label)}</th>
                <td className={`${num} font-bold`}>{r.n}</td>
              </tr>
            ))}
            {total && (
              <tr className="border-t-2 border-ink font-bold">
                <th scope="row" className="py-2 text-left">Tổng</th>
                <td className={num}>{rows.reduce((sum, r) => sum + r.n, 0)}</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </section>
  );
}

function EventTable({ title, rows, empty, name = (label) => label }: { title: string; rows: EventCounts[]; empty: string; name?: (label: string) => string }) {
  return (
    <section className="mt-9">
      <h2 className="h3">{title}</h2>
      {rows.length === 0 ? <p className="mt-2 text-soft">Chưa có dữ liệu.</p> : (
        <table className="mt-2 w-full table-fixed">
          <thead>
            <tr>{columns.map(([type, label]) => <th key={type} scope="col" className="py-1 text-right text-[15px] font-semibold text-soft">{label}</th>)}</tr>
          </thead>
          {/* the name has its own line, so four columns fit on a phone */}
          {rows.map((r) => (
            <tbody key={r.label} className="border-t border-line">
              <tr><th scope="rowgroup" colSpan={columns.length} className="break-words pt-2 text-left font-semibold">{r.label === null ? empty : name(r.label)}</th></tr>
              <tr>{columns.map(([type]) => <td key={type} className="pb-2 text-right tabular-nums">{r[type] ?? 0}</td>)}</tr>
            </tbody>
          ))}
        </table>
      )}
    </section>
  );
}
