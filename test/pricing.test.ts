import assert from "node:assert/strict";
import { test } from "node:test";
import { applyDiscount, applyFlatDiscount } from "../src/pricing/discount.ts";

test("applies a percentage and clamps it", () => {
  assert.equal(applyDiscount(10_000, 15), 8_500);
  assert.equal(applyDiscount(10_000, 150), 0);
  assert.equal(applyDiscount(10_000, -5), 10_000);
});

test("applyFlatDiscount subtracts a fixed number of cents", () => {
  assert.equal(applyFlatDiscount(10_000, 2_500), 7_500);
  assert.equal(applyFlatDiscount(1_000, 0), 1_000);
});

test("applyFlatDiscount never returns less than zero", () => {
  assert.equal(applyFlatDiscount(1_000, 1_000), 0);
  assert.equal(applyFlatDiscount(1_000, 2_500), 0);
});

test("applyFlatDiscount treats a negative discount as zero", () => {
  assert.equal(applyFlatDiscount(1_000, -500), 1_000);
});
