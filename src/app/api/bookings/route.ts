import { after } from "next/server";
import { receiveBooking } from "@/server/bookings";
import { notifyNewBooking } from "@/server/notify";

export async function POST(request: Request) {
  const { response, created } = await receiveBooking(request);
  if (created) after(() => notifyNewBooking(created));
  return response;
}
