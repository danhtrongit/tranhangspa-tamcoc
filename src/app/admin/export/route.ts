import { spaNow } from "@/lib/booking/time";
import { allBookings } from "@/server/bookings";
import { adsConversionsCsv, bookingsCsv } from "@/server/csv";
import { requireSession } from "../session";

export async function GET(request: Request) {
  await requireSession();
  const forAds = new URL(request.url).searchParams.get("type") === "ads";
  const rows = allBookings();
  return new Response(forAds ? adsConversionsCsv(rows) : bookingsCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${forAds ? "google-ads" : "dat-lich"}-${spaNow().date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
