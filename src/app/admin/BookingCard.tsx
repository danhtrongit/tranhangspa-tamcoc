import { addDays } from "@/lib/booking/time";
import { STATUSES, type BookingRow } from "@/server/bookings";
import { confirmationText, languageName, longDate, priceLine, statusLabels, treatmentLine } from "@/server/labels";
import { internationalPhone } from "@/server/text";
import { DeleteButton, NoteForm, StatusButtons } from "./controls";

const statusOptions = STATUSES.map((s): [typeof s, string] => [s, statusLabels[s]]);

const received = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", day: "numeric", month: "numeric",
});

export default function BookingCard({ b, today }: { b: BookingRow; today: string }) {
  const day = b.visit_date === today ? "Hôm nay" : b.visit_date === addDays(today, 1) ? "Ngày mai" : longDate(b.visit_date);
  const isNew = b.status === "new";
  const muted = b.status === "cancelled" || b.status === "no_show";
  return (
    <li className={`border-b border-line px-4 py-5 ${isNew ? "border-l-8 border-l-rug bg-sun-light" : ""}`}>
      <article aria-label={`Lịch ${b.code}`}>
        <h2 className={`text-xl ${muted ? "text-soft line-through" : ""}`}>
          {b.visit_time}, {day}
          {isNew && <span className="ml-2 inline-block rounded bg-rug px-2 py-0.5 text-[15px] text-white">Mới</span>}
        </h2>
        <p className="mt-1 break-words text-lg font-bold">{b.name}, {b.guests} khách</p>
        <p>{treatmentLine(b.service_id, b.duration_min) ?? "Khách chưa chọn dịch vụ, cần tư vấn"}</p>
        <p>{priceLine({ total: b.total, subtotal: b.subtotal, discountPercent: b.discount_percent, isFrom: !!b.price_is_from, guests: b.guests, channel: b.channel })}</p>
        {b.notes && <p className="mt-2 whitespace-pre-line break-words border-l-4 border-sun pl-3">{b.notes}</p>}
        <Contact b={b} />
        <StatusButtons code={b.code} status={b.status} options={statusOptions} />
        {b.staff_note && <p className="mt-2 whitespace-pre-line break-words"><b>Ghi chú của spa:</b> {b.staff_note}</p>}
        <details className="mt-1">
          <summary className="flex min-h-[44px] cursor-pointer items-center text-[15px] text-soft underline underline-offset-4">
            {b.code}, {languageName(b.locale)}, nhận lúc {received.format(new Date(b.created_at))}
          </summary>
          <NoteForm code={b.code} note={b.staff_note} />
          <DeleteButton code={b.code} name={b.name} />
        </details>
      </article>
    </li>
  );
}

function Contact({ b }: { b: BookingRow }) {
  if (!b.contact) {
    return <p className="mt-2">Khách nhắn qua WhatsApp: tìm tin có mã <b>{b.code}</b>.</p>;
  }
  const text = encodeURIComponent(confirmationText(b));
  const phone = internationalPhone(b.contact, b.locale);
  const isEmail = b.contact.includes("@");
  return (
    <>
      <p className="mt-2 break-all">{b.contact}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {phone && (
          <a className="btn-wa" href={`https://wa.me/${phone}?text=${text}`} target="_blank" rel="noopener noreferrer">Nhắn xác nhận</a>
        )}
        {isEmail && (
          <a className="btn-wa" href={`mailto:${encodeURIComponent(b.contact).replace("%40", "@")}?subject=${encodeURIComponent(`Tran Hang Spa ${b.code}`)}&body=${text.replace(/%0A/g, "%0D%0A")}`}>Gửi email xác nhận</a>
        )}
        {!isEmail && (
          <a className="btn-line" href={`tel:${phone ? `+${phone}` : b.contact.replace(/[^\d+]/g, "")}`}>Gọi</a>
        )}
      </div>
      {!phone && !isEmail && <p className="mt-1 text-[15px]">Số này thiếu mã nước nên không mở được WhatsApp.</p>}
    </>
  );
}
