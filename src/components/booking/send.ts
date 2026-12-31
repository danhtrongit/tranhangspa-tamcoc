import type { BookingInput, BookingResponse } from "@/lib/booking/types";

const post = (booking: BookingInput) =>
  fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
    keepalive: true, // survives the jump to the WhatsApp app
  });

/**
 * WhatsApp path: the guest is already on the way to WhatsApp, so a failure stays silent.
 * Retries reuse the same booking code; the server stores a code only once.
 */
export function sendQuietly(booking: BookingInput, retryDelays = [1500, 8000], busyDelays = [120_000, 600_000]) {
  const retry = () => {
    const [delay, ...later] = retryDelays;
    if (delay) setTimeout(() => sendQuietly(booking, later, busyDelays), delay);
  };
  // 429: too many bookings right now. The server counts per 10 minutes, so trying again at once is useless.
  const retryLater = () => {
    const [delay, ...later] = busyDelays;
    if (delay) setTimeout(() => sendQuietly(booking, retryDelays, later), delay);
  };
  post(booking).then((r) => {
    if (r.status === 429) retryLater();
    else if (r.status >= 500) retry();
  }, retry);
}

/** "I don't use WhatsApp" path: the answer matters, so wait for it (20 s at most). */
export async function sendRequest(booking: BookingInput): Promise<BookingResponse> {
  try {
    const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 20_000));
    const response = await Promise.race([post(booking), timeout]);
    if (response.status === 429) return { ok: false, error: "rate_limited" };
    return (await response.json()) as BookingResponse;
  } catch {
    return { ok: false, error: "server" };
  }
}
