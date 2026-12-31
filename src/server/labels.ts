import { OFFER_PERCENT, offerApplies, type BookingChannel } from "@/data/offer";
import { allItems } from "@/data/services";
import { site } from "@/data/site";
import { intlLocale, localeNames, type Locale } from "@/i18n/config";
import { formatMinutes, formatVnd } from "@/lib/format";
import { itemName } from "@/lib/localize";
import type { BookingStatus } from "./bookings";

// Wording for the receptionist (Vietnamese) and the confirmation sent to the guest (their language).

export const statusLabels: Record<BookingStatus, string> = {
  new: "Mới",
  confirmed: "Đã xác nhận",
  arrived: "Đã đến",
  no_show: "Không đến",
  cancelled: "Huỷ",
};

export const languageName = (locale: string) =>
  ({ en: "Tiếng Anh", vi: "Tiếng Việt", de: "Tiếng Đức", fr: "Tiếng Pháp", es: "Tiếng Tây Ban Nha" })[locale] ??
  localeNames[locale as Locale] ?? locale;

export function treatmentName(serviceId: string | null, locale: Locale = "vi"): string | null {
  const item = allItems().find((i) => i.id === serviceId);
  return item ? itemName(item, locale) : serviceId;
}

export function treatmentLine(serviceId: string | null, durationMin: number | null, locale: Locale = "vi"): string | null {
  const name = treatmentName(serviceId, locale);
  return name && durationMin ? `${name}, ${formatMinutes(durationMin, locale)}` : name;
}

/** "Thứ Năm, 31/12/2026" */
export function longDate(date: string, locale: Locale = "vi"): string {
  const d = new Date(`${date}T00:00:00Z`);
  return new Intl.DateTimeFormat(intlLocale[locale], {
    timeZone: "UTC", weekday: "long", day: "numeric", month: locale === "vi" ? "numeric" : "long", year: "numeric",
  }).format(d);
}

export function priceLine(p: {
  total: number | null; subtotal: number | null; discountPercent: number; isFrom: boolean; guests: number; channel: BookingChannel;
}): string {
  if (p.total === null || p.subtotal === null)
    return `Chưa có giá, cần tư vấn${offerApplies(p.guests, p.channel) ? ` (khách được giảm ${OFFER_PERCENT}%)` : ""}`;
  const total = `${p.isFrom ? "Từ " : ""}${formatVnd(p.total / 1000, "vi")}`;
  return p.discountPercent ? `${total} (đã giảm ${p.discountPercent}%, giá gốc ${formatVnd(p.subtotal / 1000, "vi")})` : total;
}

type Confirmation = { hello: string; confirmed: string; guests: string; total: string; from: string; code: string; address: string; bye: string };

const confirmation: Record<Locale, Confirmation> = {
  en: { hello: "Hi {name}, this is Tran Hang Spa in Tam Coc.", confirmed: "Your booking is confirmed:", guests: "Guests", total: "Total", from: "from", code: "Code", address: "Directions", bye: "See you soon!" },
  vi: { hello: "Chào {name}, đây là Trần Hằng Spa Tam Cốc.", confirmed: "Lịch hẹn của bạn đã được xác nhận:", guests: "Số khách", total: "Tổng", from: "từ", code: "Mã", address: "Chỉ đường", bye: "Hẹn gặp bạn!" },
  de: { hello: "Hallo {name}, hier ist Tran Hang Spa in Tam Coc.", confirmed: "Deine Buchung ist bestätigt:", guests: "Gäste", total: "Gesamt", from: "ab", code: "Code", address: "Wegbeschreibung", bye: "Bis bald!" },
  fr: { hello: "Bonjour {name}, ici Tran Hang Spa à Tam Coc.", confirmed: "Votre réservation est confirmée :", guests: "Personnes", total: "Total", from: "à partir de", code: "Code", address: "Itinéraire", bye: "À bientôt !" },
  es: { hello: "Hola {name}, somos Tran Hang Spa en Tam Coc.", confirmed: "Tu reserva está confirmada:", guests: "Personas", total: "Total", from: "desde", code: "Código", address: "Cómo llegar", bye: "¡Hasta pronto!" },
};

export function confirmationText(b: {
  locale: Locale; name: string; service_id: string | null; duration_min: number | null; visit_date: string; visit_time: string;
  guests: number; total: number | null; price_is_from: number; code: string;
}): string {
  const t = confirmation[b.locale] ?? confirmation.en;
  return [
    t.hello.replace("{name}", () => b.name),
    t.confirmed,
    treatmentLine(b.service_id, b.duration_min, b.locale),
    `${longDate(b.visit_date, b.locale)}, ${b.visit_time}`,
    `${t.guests}: ${b.guests}`,
    b.total !== null && `${t.total}: ${b.price_is_from ? `${t.from} ` : ""}${formatVnd(b.total / 1000, b.locale)}`,
    `${t.code}: ${b.code}`,
    `${t.address}: ${site.directionsUrl}`,
    t.bye,
  ].filter(Boolean).join("\n");
}

const places: Record<string, string> = {
  mobile_bar: "Thanh nút dưới màn hình điện thoại",
  header: "Đầu trang",
  hero: "Trang chủ, khung đầu tiên",
  home: "Trang chủ, danh sách nổi bật",
  services: "Trang bảng giá",
  offer: "Khung ưu đãi 10%",
  find_us: "Mục Đường đi",
  find_us_map: "Mục Đường đi, bản đồ",
  reviews_read: "Mục Đánh giá, đọc trên Google",
  reviews_write: "Mục Đánh giá, viết đánh giá",
  footer: "Cuối trang",
  privacy: "Trang quyền riêng tư",
  error: "Trang báo lỗi",
  booking_fallback: "Form đặt lịch, link dự phòng",
  link_booking: "Link #booking (từ quảng cáo)",
};

/** "services:thai-massage" -> "Trang bảng giá: Mát Xa Thái" */
export function buttonName(source: string): string {
  const [place, id] = source.split(":");
  const name = Object.hasOwn(places, place) ? places[place] : place; // the text comes from visitors: "constructor" is no label
  return id ? `${name}: ${treatmentName(id) ?? id}` : name;
}
