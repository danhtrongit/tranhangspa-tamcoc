import { priceLine } from "@/server/labels";
import assert from "node:assert/strict";
import { test } from "node:test";
import { getQuote } from "@/data/offer";
import { de } from "@/i18n/de";
import { en } from "@/i18n/en";
import { es } from "@/i18n/es";
import { fr } from "@/i18n/fr";
import { vi } from "@/i18n/vi";
import { addDays, dateValue, dayButton, isOpenNow, spaNow, timeSlots } from "@/lib/booking/time";

test("the website shows list prices, without any discount", () => {
  assert.deepEqual(getQuote("aroma-massage", 60, 2), { total: 600, isFrom: false });
  assert.equal(getQuote("aroma-massage", 60, 3)?.total, 900);
  assert.equal(getQuote("gel-polish", null, 1)?.total, 250);
  assert.deepEqual(getQuote("haircut-men", null, 1), { total: 250, isFrom: true }); // a price range is a lower bound
});

test("no page text states a percentage", () => {
  for (const [locale, dict] of Object.entries({ en, vi, de, fr, es }))
    assert.doesNotMatch(JSON.stringify(dict), /\d\s*%|\{percent\}/, locale);
});

test("no price for an unknown treatment or duration", () => {
  assert.equal(getQuote("nope", 60, 1), null);
  assert.equal(getQuote("aroma-massage", 61, 1), null);
  assert.equal(getQuote(null, null, 1), null);
});

test("the spa clock is Vietnam time", () => {
  assert.deepEqual(spaNow(new Date("2026-12-31T17:30:00Z")), { date: "2027-01-01", time: "00:30" });
  assert.equal(addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(isOpenNow(new Date("2026-12-31T01:00:00Z")), true); // 08:00
  assert.equal(isOpenNow(new Date("2026-12-31T16:30:00Z")), false); // 23:30
});

test("time slots start after now and end by closing time", () => {
  const now = new Date("2026-12-31T07:05:00Z"); // 14:05
  assert.equal(timeSlots("2026-12-31", 60, now)[0], "14:30");
  assert.equal(timeSlots("2027-01-01", 60, now)[0], "08:00");
  assert.equal(timeSlots("2027-01-01", 60, now).at(-1), "22:30");
  assert.equal(timeSlots("2027-01-01", 120, now).at(-1), "21:30");
  assert.deepEqual(timeSlots("2026-12-30", 60, now), []);
});

test("a chosen day stays the same day when midnight passes", () => {
  const before = spaNow(new Date("2027-01-05T16:58:00Z")).date; // 23:58
  const after = spaNow(new Date("2027-01-05T17:01:00Z")).date; // 00:01 the next day
  const chosen = addDays(before, 1);
  assert.equal(dayButton(chosen, before), "tomorrow");
  assert.equal(dayButton(chosen, after), "today"); // still 6 January
  assert.equal(dayButton(before, after), null); // has passed: choose again
  assert.equal(dayButton("2027-01-20", after), "other");
});

test("date field: only a usable date counts", () => {
  assert.equal(dateValue("2027-01-05"), "2027-01-05");
  for (const bad of ["", "12027-01-05", "2027-1-5"]) assert.equal(dateValue(bad), "");
});

test("reception sees the list price, and the old price of guests who were shown a discount", () => {
  const p = { total: 600_000, subtotal: 600_000, discountPercent: 0, isFrom: false };
  assert.equal(priceLine(p), "600.000₫ (giá niêm yết, chưa trừ giảm giá)");
  assert.equal(priceLine({ ...p, total: 540_000, discountPercent: 10 }), "540.000₫ (đã giảm 10%, giá gốc 600.000₫)");
  assert.equal(priceLine({ ...p, total: null, subtotal: null }), "Chưa có giá, cần tư vấn");
});
