import type { BookingRow } from "./bookings";
import { languageName, statusLabels, treatmentName } from "./labels";

type Cell = string | number | null;

/**
 * Quotes a cell. Text that a spreadsheet would run as a formula, or a phone number it would round, gets a leading apostrophe.
 * Excel on a Vietnamese PC splits at ";" and ignores our quotes, so a new cell can also start in the middle of the text.
 */
export function csvCell(value: Cell): string {
  if (typeof value === "number") return String(value);
  let text = value ?? "";
  text = text.replace(/([;\t\r\n][\s"]*)(?=[=+\-@])/g, "$1'");
  if (/^\s*[=+\-@\t\r]|^\d{9,}$/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) || text !== text.trim() ? `"${text.replace(/"/g, '""')}"` : text;
}

const toCsv = (rows: Cell[][]) => rows.map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";

/** 2026-12-31 14:05:00+07:00, the format Google Ads accepts */
export function spaTimestamp(iso: string): string {
  return `${new Date(Date.parse(iso) + 7 * 3_600_000).toISOString().slice(0, 19).replace("T", " ")}+07:00`;
}

/** Full list for the spa. The BOM makes Excel read Vietnamese correctly. */
export function bookingsCsv(rows: BookingRow[]): string {
  const header = [
    "Mã", "Trạng thái", "Ngày hẹn", "Giờ hẹn", "Dịch vụ", "Số phút", "Số khách", "Giá gốc (VND)", "Giảm (%)", "Tổng (VND)", "Giá từ",
    "Tên", "Liên hệ", "Ngôn ngữ", "Ghi chú của khách", "Ghi chú của spa", "Kênh", "Nhận lúc", "gclid",
  ];
  return "\uFEFF" + toCsv([header, ...rows.map((b): Cell[] => [
    b.code, statusLabels[b.status], b.visit_date, b.visit_time, treatmentName(b.service_id) ?? "Cần tư vấn", b.duration_min, b.guests,
    b.subtotal, b.discount_percent, b.total, b.price_is_from ? "có" : "",
    b.name, b.contact, languageName(b.locale), b.notes, b.staff_note, b.channel === "whatsapp" ? "WhatsApp" : "Yêu cầu trên web",
    spaTimestamp(b.created_at), b.gclid,
  ])]);
}

/** Only guests who really came after an ad click, without any personal data: ready to upload to Google Ads. */
export const ADS_CONVERSION_NAME = "Khach den spa";
export function adsConversionsCsv(rows: BookingRow[]): string {
  return toCsv([
    ["Google Click ID", "Conversion Name", "Conversion Time", "Conversion Value", "Conversion Currency", "Order ID"],
    ...rows.filter((b) => b.gclid && b.status === "arrived").map((b): Cell[] => [
      b.gclid, ADS_CONVERSION_NAME, spaTimestamp(b.created_at), b.total, "VND", b.code,
    ]),
  ]);
}
