import { priceLine } from "@/server/labels";
import assert from "node:assert/strict";
import { test } from "node:test";
import { getQuote } from "@/data/offer";
import { allItems } from "@/data/services";
import { addDays, dateValue, dayButton, isOpenNow, spaNow, timeSlots } from "@/lib/booking/time";

test("WhatsApp gives 10% off, a web request does not", () => {
  assert.deepEqual(getQuote("aroma-massage", 60, 2, "whatsapp"), { subtotal: 600, discountPercent: 10, total: 540, isFrom: false });
  assert.deepEqual(getQuote("aroma-massage", 60, 2, "request"), { subtotal: 600, discountPercent: 0, total: 600, isFrom: false });
});

test("a group of 3 gets 10% on any channel, and never 20%", () => {
  assert.equal(getQuote("aroma-massage", 60, 3, "request")?.total, 810);
  assert.equal(getQuote("aroma-massage", 60, 3, "whatsapp")?.total, 810);
});

test("nails and combos get the discount too; a price range is a lower bound", () => {
  assert.equal(getQuote("gel-polish", null, 1, "whatsapp")?.total, 225);
  assert.equal(getQuote("combo-1", allItems().find((i) => i.id === "combo-1")!.durations![0].min, 1, "whatsapp")?.discountPercent, 10);
  assert.deepEqual(getQuote("haircut-men", null, 1, "whatsapp"), { subtotal: 250, discountPercent: 10, total: 225, isFrom: true });
});

test("no price for an unknown treatment or duration", () => {
  assert.equal(getQuote("nope", 60, 1, "whatsapp"), null);
  assert.equal(getQuote("aroma-massage", 61, 1, "whatsapp"), null);
  assert.equal(getQuote(null, null, 1, "whatsapp"), null);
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

test("undecided guests: reception still sees who gets the 10%", () => {
  const open = { total: null, subtotal: null, discountPercent: 0, isFrom: false };
  assert.match(priceLine({ ...open, guests: 1, channel: "whatsapp" }), /giảm 10%/);
  assert.match(priceLine({ ...open, guests: 3, channel: "request" }), /giảm 10%/);
  assert.doesNotMatch(priceLine({ ...open, guests: 2, channel: "request" }), /giảm/);
});
