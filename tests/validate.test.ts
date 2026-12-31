import assert from "node:assert/strict";
import { test } from "node:test";
import { buttonName } from "@/server/labels";
import { internationalPhone, searchKey } from "@/server/text";
import { cleanSource, validateBooking, validateEvent } from "@/server/validate";
import { bookingInput } from "./helpers";

const now = new Date("2026-12-31T07:05:00Z"); // 14:05 at the spa
const base = { date: "2027-01-01" };
const check = (change: object, adsConsent = false) => validateBooking({ ...bookingInput(base), ...change }, { adsConsent, now });
const fields = (change: object) => {
  const r = check(change);
  return r.ok ? [] : r.fields;
};

test("a normal booking passes and the price is computed on the server", () => {
  const r = check({ total: 1, price: 1 });
  assert.ok(r.ok);
  assert.equal(r.booking.subtotal, 600_000);
  assert.equal(r.booking.total, 600_000);
});

test("bad values are named", () => {
  assert.deepEqual(fields({ code: "TH-ABC" }), ["code"]);
  assert.deepEqual(fields({ code: "TH-ABCDE0" }), ["code"]);
  assert.deepEqual(fields({ locale: "xx" }), ["locale"]);
  assert.deepEqual(fields({ channel: "fax" }), ["channel"]);
  assert.deepEqual(fields({ serviceId: "nope" }), ["serviceId"]);
  assert.deepEqual(fields({ durationMin: 61 }), ["durationMin"]);
  assert.deepEqual(fields({ durationMin: "60" }), ["durationMin"]);
  assert.deepEqual(fields({ name: "  " }), ["name"]);
  assert.deepEqual(fields({ name: "x".repeat(81) }), ["name"]);
  assert.deepEqual(fields({ notes: "x".repeat(501) }), ["notes"]);
  for (const guests of [0, 31, 1.5, "2", null]) assert.deepEqual(fields({ guests }), ["guests"]);
  for (const junk of [null, 5, "x", []]) assert.equal(validateBooking(junk, { adsConsent: false }).ok, false);
});

test("dates: real, from today to 90 days ahead", () => {
  for (const date of ["2026-12-30", "2027-04-01", "2027-02-30", "2027-1-1", "tomorrow", undefined]) assert.deepEqual(fields({ date }), ["date"], String(date));
  assert.deepEqual(fields({ date: "2027-03-31" }), []);
});

test("times: inside opening hours, finished by closing time, not past", () => {
  for (const time of ["07:30", "23:00", "24:00", "9:00", "10:00:00"]) assert.deepEqual(fields({ time }), ["time"], time);
  assert.deepEqual(fields({ time: "22:30" }), []);
  assert.deepEqual(fields({ date: "2026-12-31", time: "13:30" }), ["time"]);
  assert.deepEqual(fields({ date: "2026-12-31", time: "13:35" }), []); // 30 minutes grace
});

test("contact is required only for a web request", () => {
  assert.deepEqual(fields({ contact: "" }), []);
  assert.deepEqual(fields({ channel: "request" }), ["contact"]);
  assert.deepEqual(fields({ channel: "request", contact: "call me" }), ["contact"]);
  assert.deepEqual(fields({ channel: "request", contact: "+44 7700 900000" }), []);
  assert.deepEqual(fields({ channel: "request", contact: "ana@example.com" }), []);
});

test("undecided guests and treatments without duration", () => {
  const undecided = check({ serviceId: null, durationMin: null });
  assert.ok(undecided.ok && undecided.booking.total === null);
  const nails = check({ serviceId: "gel-polish", durationMin: null });
  assert.ok(nails.ok && nails.booking.total === 500_000);
});

test("gclid is kept only with advertising consent", () => {
  const attribution = { gclid: "Cj0KCQiA_test-123" };
  const without = check({ attribution });
  const withConsent = check({ attribution }, true);
  assert.ok(without.ok && without.booking.gclid === null);
  assert.ok(withConsent.ok && withConsent.booking.gclid === "Cj0KCQiA_test-123");
});

test("control characters are removed from text", () => {
  const r = check({ name: "Ana\u0000\nB\u202E", notes: "a\r\nb" });
  assert.ok(r.ok);
  assert.equal(r.booking.name, "Ana  B");
  assert.equal(r.booking.notes, "a\nb");
});

test("events: only known types, text trimmed, query string dropped", () => {
  assert.equal(validateEvent({ type: "hack", source: "x", path: "/en" }), null);
  assert.equal(validateEvent({ type: "booking_submit", source: "x", path: "/en" }), null);
  const e = validateEvent({ type: "call_click", source: "x".repeat(500), path: "/en?gclid=1", attribution: { utm_source: "google", gclid: "secret" } });
  assert.equal(e?.source.length, 80);
  assert.equal(e?.path, "/en");
  assert.ok(!JSON.stringify(e).includes("secret"));
});

test("phone numbers for wa.me", () => {
  assert.equal(internationalPhone("+44 (0)7700 900000", "en"), "447700900000");
  assert.equal(internationalPhone("0033 6 12 34 56 78", "fr"), "33612345678");
  assert.equal(internationalPhone("0349 509 257", "vi"), "84349509257");
  assert.equal(internationalPhone("07700 900000", "en"), null); // country unknown
  assert.equal(internationalPhone("ana@example.com", "en"), null);
  assert.equal(internationalPhone("(+34) 612 345 678", "es"), "34612345678");
  assert.equal(internationalPhone("84 349 509 257", "en"), "84349509257");
  // No country code: these used to open a chat with a stranger in Switzerland and Australia.
  assert.equal(internationalPhone("(415) 555-2671", "en"), null);
  assert.equal(internationalPhone("612 345 678", "es"), null);
});

test("button names: only our own sources, and words like __proto__ stay text", () => {
  assert.equal(cleanSource("services:thai-massage"), "services:thai-massage");
  assert.equal(cleanSource("find_us_map"), "find_us_map");
  for (const bad of ["__proto__", "<b>x</b>", "Hero", "", 5]) assert.equal(cleanSource(bad), "?");
  for (const word of ["__proto__", "constructor", "toString"]) assert.equal(buttonName(word), word);
  assert.equal(buttonName("services:thai-massage"), "Trang bảng giá: Mát Xa Thái");
  assert.equal(buttonName("link_booking"), "Link #booking (từ quảng cáo)");
});

test("search ignores accents and spaces", () => {
  assert.ok(searchKey("Đặng Trần Hằng TH-ABC234 +84 349 509 257").includes(searchKey("tran hang")));
  assert.equal(searchKey("Đ"), "d");
});
