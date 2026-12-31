import { site } from "@/data/site";
import { longDate, priceLine, treatmentLine } from "./labels";
import type { ValidBooking } from "./validate";

export const telegramConfigured = () => !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

/**
 * No name, contact or notes: the privacy page promises that only the spa team sees them and that they are
 * deleted after 12 months, which cannot be kept for copies in Telegram. Those details are in /admin.
 */
export function bookingMessage(b: ValidBooking): string {
  return [
    b.channel === "whatsapp"
      ? "LỊCH MỚI qua WhatsApp. Tìm tin nhắn có mã bên dưới."
      : "LỊCH MỚI từ website. KHÁCH ĐANG CHỜ SPA LIÊN HỆ.",
    "",
    `Mã: ${b.code}`,
    `Dịch vụ: ${treatmentLine(b.serviceId, b.durationMin) ?? "Khách chưa chọn, cần tư vấn"}`,
    `Giờ hẹn: ${b.time}, ${longDate(b.date)}`,
    `Số khách: ${b.guests}`,
    `Giá: ${priceLine({ ...b, isFrom: b.priceIsFrom })}`,
    ...(b.notes ? ["Có ghi chú, xem trong trang quản lý"] : []),
    "",
    `Mở trang quản lý: ${site.domain}/admin`,
  ].join("\n");
}

/** Tells the spa about a new booking. Runs after the visitor got their answer; never throws, never logs guest data. */
export async function notifyNewBooking(booking: ValidBooking): Promise<void> {
  if (!telegramConfigured()) return;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: bookingMessage(booking),
          link_preview_options: { is_disabled: true },
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (response.ok) return;
      console.error(`telegram: HTTP ${response.status} (attempt ${attempt})`);
      if (response.status < 500 && response.status !== 429) return; // wrong token or chat id: retrying is useless
    } catch (error) {
      console.error(`telegram: ${(error as Error).name} (attempt ${attempt})`);
    }
    if (attempt === 1) await new Promise((r) => setTimeout(r, 3000));
  }
}
