import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { sendQuietly } from "@/components/booking/send";
import { addDays, spaNow } from "@/lib/booking/time";
import { countNew, deleteBooking, getBooking, insertBooking, listBookings, receiveBooking, setBookingStatus } from "@/server/bookings";
import { closeDb, getDb } from "@/server/db";
import { countEvents, receiveEvent } from "@/server/events";
import { clientKey, network, rateLimiter } from "@/server/http";
import { bookingMessage, notifyNewBooking } from "@/server/notify";
import { validateBooking, type ValidBooking } from "@/server/validate";
import { bookingInput, post, useTempDb } from "./helpers";

useTempDb();
const send = (body: unknown, headers?: Record<string, string>) => receiveBooking(post("/api/bookings", body, headers));
const rowCount = () => (getDb().prepare("SELECT count(*) AS n FROM bookings").get() as { n: number }).n;

test("stores a booking once, however often it is sent", async () => {
  const input = bookingInput();
  const first = await send(input);
  assert.equal(first.response.status, 200);
  assert.deepEqual(await first.response.json(), { ok: true, code: input.code });
  assert.ok(first.created);
  const again = await send(input);
  assert.deepEqual(await again.response.json(), { ok: true, code: input.code });
  assert.equal(again.created, undefined); // no second notification
  assert.equal(rowCount(), 1);
  assert.equal(countEvents("total", 7)[0].booking_submit, 1);
});

test("no answer, then WhatsApp instead: still one booking, with the WhatsApp price", async () => {
  const input = bookingInput({ channel: "request", contact: "+44 7700 900000" });
  await send(input);
  const before = rowCount();
  await send({ ...input, name: "Somebody else", channel: "whatsapp" }); // another visit: nothing changes
  assert.deepEqual([getBooking(input.code)?.channel, getBooking(input.code)?.name], ["request", "Ana"]);
  const { response, created } = await send({ ...input, channel: "whatsapp", contact: undefined });
  assert.equal((await response.json()).ok, true);
  assert.equal(created, undefined);
  const row = getBooking(input.code)!;
  assert.deepEqual([row.channel, row.discount_percent, row.total, row.contact], ["whatsapp", 10, 540_000, "+44 7700 900000"]);
  await send(input); // a late copy of the first request does not undo it
  assert.equal(getBooking(input.code)?.channel, "whatsapp");
  assert.equal(rowCount(), before);
});

test("honeypot gets a fake ok and is not stored", async () => {
  const input = bookingInput({ extra: "http://spam" });
  const { response, created } = await send(input);
  assert.equal((await response.json()).ok, true);
  assert.equal(created, undefined);
  assert.equal(getBooking(input.code), undefined);
});

test("refuses other websites, other content types, big and broken bodies", async () => {
  assert.equal((await send(bookingInput(), { origin: "https://evil.test" })).response.status, 403);
  assert.equal((await send(bookingInput(), { "sec-fetch-site": "cross-site" })).response.status, 403);
  assert.equal((await send(bookingInput(), { "content-type": "text/plain" })).response.status, 400);
  assert.equal((await send({ ...bookingInput(), notes: "x".repeat(20_000) })).response.status, 400);
  assert.equal((await send("{oops")).response.status, 400);
});

test("limits one visitor, and a faked X-Forwarded-For does not help", async () => {
  let last = 0;
  for (let i = 0; i < 13; i++) last = (await send({}, { "x-forwarded-for": `1.2.3.${i}, 9.9.9.9` })).response.status;
  assert.equal(last, 429);
  assert.equal((await send(bookingInput())).response.status, 200);
  const take = rateLimiter(1, 1000);
  assert.deepEqual([take("a", 0), take("a", 1), take("b", 1), take("a", 1000)], [true, false, true, true]);
});

test("one IPv6 network is one visitor", () => {
  assert.equal(network("2001:db8:1:2:aaaa::1"), "2001:db8:1:2");
  assert.equal(network("2001:0db8:0001:0002::9"), "2001:db8:1:2");
  assert.equal(network("2001:db8::1"), "2001:db8:0:0");
  assert.equal(network("::1"), "0:0:0:0");
  assert.equal(network("::ffff:1.2.3.4"), "1.2.3.4");
  assert.equal(network("1.2.3.4"), "1.2.3.4");
  const key = (ip: string) => clientKey(new Headers({ "x-forwarded-for": ip }));
  assert.equal(key("2001:db8:1:2::1"), key("2001:db8:1:2:ffff::9"));
  assert.notEqual(key("2001:db8:1:2::1"), key("2001:db8:1:3::1"));
  assert.notEqual(key("1.2.3.4"), key("1.2.3.5"));
});

test("WhatsApp bookings are sent again later when the server is busy", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const answers = [429, 500, 200];
  const fetched = t.mock.method(globalThis, "fetch", async () => new Response("{}", { status: answers.shift() }));
  const settle = () => new Promise((r) => setImmediate(r));
  sendQuietly(bookingInput());
  await settle();
  t.mock.timers.tick(119_000);
  await settle();
  assert.equal(fetched.mock.callCount(), 1);
  t.mock.timers.tick(1_000);
  await settle();
  assert.equal(fetched.mock.callCount(), 2);
  t.mock.timers.tick(1_500);
  await settle();
  assert.equal(fetched.mock.callCount(), 3);
  t.mock.timers.tick(3_600_000);
  await settle();
  assert.equal(fetched.mock.callCount(), 3);
});

test("gclid needs the consent cookie", async () => {
  const attribution = { gclid: "Cj0KCQiA_test-123", utm_source: "google" };
  const yes = bookingInput({ attribution });
  const no = bookingInput({ attribution });
  await send(yes, { cookie: "NEXT_LOCALE=en; thspa_consent=1.0.1" });
  await send(no, { cookie: "thspa_consent=1.1.0" });
  assert.equal(getBooking(yes.code)?.gclid, "Cj0KCQiA_test-123");
  assert.equal(getBooking(no.code)?.gclid, null);
});

test("events always answer 204 and keep no visitor data", async () => {
  const event = { type: "whatsapp_click", source: "hero", path: "/en", attribution: { utm_source: "google", utm_medium: "cpc" } };
  assert.equal((await receiveEvent(post("/api/events", event))).status, 204);
  assert.equal((await receiveEvent(post("/api/events", "junk"))).status, 204);
  assert.equal((await receiveEvent(post("/api/events", event, { origin: "https://evil.test" }))).status, 204);
  assert.equal(countEvents("total", 7)[0].whatsapp_click, 1);
  assert.equal(countEvents("traffic", 7).find((r) => r.label === "google / cpc")?.whatsapp_click, 1);
});

test("list: new first, search, status, delete leaves nothing in the files", async () => {
  const input = bookingInput({ name: "Trần Đặc Biệt", contact: "+44 7700 900123" });
  await send(input);
  const waiting = countNew();
  assert.equal(listBookings("all", "tran dac", 10)[0].code, input.code);
  assert.equal(listBookings("all", "7700900123", 10)[0].code, input.code);
  assert.equal(listBookings("all", "%", 10).length, listBookings("all", "", 10).length);
  assert.ok(listBookings("today", "", 50).some((b) => b.code === input.code)); // new, although for tomorrow
  setBookingStatus(input.code, "confirmed");
  assert.equal(countNew(), waiting - 1);
  assert.ok(!listBookings("today", "", 50).some((b) => b.code === input.code));
  deleteBooking(input.code);
  assert.equal(getBooking(input.code), undefined);
  for (const file of ["spa.db", "spa.db-wal"]) assert.ok(!readFileSync(join(process.env.DATA_DIR!, file)).includes("Trần Đặc Biệt"), file);
});

test("old bookings and events are removed, and a restart keeps the rest", () => {
  const valid = validateBooking(bookingInput(), { adsConsent: false });
  assert.ok(valid.ok);
  const today = spaNow().date;
  const at = (code: string, date: string): ValidBooking => ({ ...valid.booking, code, date });
  insertBooking(at("TH-AAAAAA", addDays(today, -366)));
  insertBooking(at("TH-BBBBBB", addDays(today, -365)));
  getDb().prepare("INSERT INTO events (day, type, source, path) VALUES (?, 'call_click', 'old', '/en')").run(addDays(today, -731));
  closeDb();
  assert.equal(getBooking("TH-AAAAAA"), undefined);
  assert.ok(getBooking("TH-BBBBBB"));
  assert.equal((getDb().prepare("SELECT count(*) AS n FROM events WHERE source = 'old'").get() as { n: number }).n, 0);
});

test("the Telegram message has the visit but nothing personal", () => {
  const message = (change: Parameters<typeof bookingInput>[0]) => {
    const r = validateBooking(bookingInput({ name: "Oliver Smith", ...change }), { adsConsent: false });
    assert.ok(r.ok);
    return { text: bookingMessage(r.booking), code: r.booking.code };
  };
  const { text, code } = message({ channel: "request", guests: 3, notes: "Sore back", contact: "+44 7700 900000" });
  for (const part of [
    "KHÁCH ĐANG CHỜ SPA LIÊN HỆ", code, "Mát Xa Hương Thơm (Aroma), 60 phút", "10:00", "Số khách: 3",
    "810.000₫ (đã giảm 10%, giá gốc 900.000₫)", "Có ghi chú, xem trong trang quản lý", "https://tranhangspatamcoc.com/admin",
  ]) assert.ok(text.includes(part), part);
  for (const secret of ["Oliver", "Smith", "7700", "Sore"]) assert.ok(!text.includes(secret), secret);

  const whatsapp = message({ channel: "whatsapp" }).text;
  assert.ok(whatsapp.includes("WhatsApp") && !whatsapp.includes("CHỜ SPA") && !whatsapp.includes("Có ghi chú"));
});

test("a refused Telegram message is logged without guest data and never throws", async (t) => {
  const r = validateBooking(bookingInput({ name: "Secret Guest" }), { adsConsent: false });
  assert.ok(r.ok);
  const send = t.mock.method(globalThis, "fetch", async () => new Response("", { status: 401 }));
  const log = t.mock.method(console, "error", () => {});
  delete process.env.TELEGRAM_BOT_TOKEN;
  await notifyNewBooking(r.booking);
  assert.equal(send.mock.callCount(), 0); // off without settings
  Object.assign(process.env, { TELEGRAM_BOT_TOKEN: "123:token", TELEGRAM_CHAT_ID: "42" });
  await notifyNewBooking(r.booking);
  assert.equal(send.mock.callCount(), 1);
  const [url, init] = send.mock.calls[0].arguments as unknown as [string, { body: string }];
  assert.equal(url, "https://api.telegram.org/bot123:token/sendMessage");
  assert.equal(JSON.parse(init.body).chat_id, "42");
  assert.ok(!init.body.includes("Secret"));
  const logged = JSON.stringify(log.mock.calls.map((c) => c.arguments));
  assert.ok(logged.includes("401") && !logged.includes("Secret") && !logged.includes("token"));
});
