import assert from "node:assert/strict";
import { test } from "node:test";
import { checkPassword, createSession, loginEnabled, tryLogin, verifySession } from "@/server/auth";
import { insertBooking, getBooking } from "@/server/bookings";
import { adsConversionsCsv, bookingsCsv, csvCell, spaTimestamp } from "@/server/csv";
import { confirmationText } from "@/server/labels";
import { validateBooking } from "@/server/validate";
import { bookingInput, useTempDb } from "./helpers";

useTempDb();

test("login is off without a long enough password", () => {
  delete process.env.ADMIN_PASSWORD;
  assert.equal(loginEnabled(), false);
  assert.equal(checkPassword(""), false);
  process.env.ADMIN_PASSWORD = "short";
  assert.equal(checkPassword("short"), false);
  assert.equal(verifySession("1"), false);
});

test("session: valid until it expires, is changed, or the password changes", () => {
  process.env.ADMIN_PASSWORD = "correct horse";
  delete process.env.SESSION_SECRET;
  assert.equal(checkPassword("correct horse"), true);
  assert.equal(checkPassword("correct horsf"), false);
  const token = createSession();
  assert.equal(verifySession(token), true);
  assert.equal(verifySession(token, Date.now() + 31 * 86_400_000), false);
  assert.equal(verifySession(token.replace(/^\d/, "9")), false);
  for (const bad of [undefined, "", ".", "a.b", `${token}.x`]) assert.equal(verifySession(bad), false);
  process.env.SESSION_SECRET = "another secret";
  assert.equal(verifySession(token), false);
  delete process.env.SESSION_SECRET;
  process.env.ADMIN_PASSWORD = "a new password";
  assert.equal(verifySession(token), false);
});

test("login: five tries per visitor, and strangers cannot lock the spa out", (t) => {
  process.env.ADMIN_PASSWORD = "correct horse";
  const log = t.mock.method(console, "error", () => {});
  for (let i = 0; i < 5; i++) assert.equal(tryLogin("guesser", "wrong"), "wrong");
  assert.equal(tryLogin("guesser", "correct horse"), "limited");
  for (let i = 0; i < 200; i++) tryLogin(`stranger ${i % 40}`, "wrong");
  assert.equal(tryLogin("spa", "correct horse"), "ok");
  assert.equal(log.mock.callCount(), 1); // one warning, not one per try
});

test("CSV cells: quoting and formulas", () => {
  assert.equal(csvCell('say "hi", ok'), '"say ""hi"", ok"');
  assert.equal(csvCell("a\nb"), '"a\nb"');
  assert.equal(csvCell("=1+1"), "'=1+1");
  assert.equal(csvCell("+44 7700"), "'+44 7700");
  assert.equal(csvCell("  @SUM(A1)"), "'  @SUM(A1)");
  assert.equal(csvCell("0912345678"), "'0912345678");
  // Excel with ";" as separator starts a new cell after every ";" and line break, whatever we quoted
  assert.equal(csvCell("Ana;=1+1;"), "Ana;'=1+1;");
  assert.equal(csvCell("hi\n=WEBSERVICE(A1);"), "\"hi\n'=WEBSERVICE(A1);\"");
  assert.equal(csvCell('a; "=1+1'), '"a; ""\'=1+1"');
  assert.equal(csvCell("a;\t@x\n -1"), "\"a;\t'@x\n '-1\"");
  assert.equal(csvCell("tea; no-oil = ok"), "tea; no-oil = ok");
  assert.equal(csvCell(-5), "-5");
  assert.equal(csvCell(null), "");
});

test("exports: BOM for Excel, and no personal data in the Google Ads file", () => {
  const r = validateBooking(bookingInput({ name: "=Hằng", attribution: { gclid: "Cj0KCQiA_test-123" } }), { adsConsent: true });
  assert.ok(r.ok);
  insertBooking(r.booking);
  const row = getBooking(r.booking.code)!;
  const csv = bookingsCsv([row]);
  assert.ok(csv.startsWith("\uFEFFMã,"));
  assert.ok(csv.includes("'=Hằng"));
  assert.equal(adsConversionsCsv([row]).trim().split("\r\n").length, 1); // not arrived yet
  const ads = adsConversionsCsv([{ ...row, status: "arrived" }]);
  assert.ok(ads.includes("Cj0KCQiA_test-123,Khach den spa,") && ads.includes("+07:00,540000,VND,"));
  assert.ok(!ads.includes("Hằng"));
  assert.equal(spaTimestamp("2026-12-31T17:30:00.000Z"), "2027-01-01 00:30:00+07:00");
});

test("the confirmation is written in the guest's language", () => {
  const b = { name: "Léa $&", service_id: "aroma-massage", duration_min: 60, visit_date: "2027-01-02", visit_time: "10:00", guests: 2, total: 540_000, price_is_from: 0, code: "TH-ABCDEF" };
  assert.match(confirmationText({ ...b, locale: "fr" }), /^Bonjour Léa \$&, .*samedi 2 janvier 2027, 10:00/s);
  assert.match(confirmationText({ ...b, locale: "vi" }), /540\.000₫/);
});
