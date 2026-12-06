const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateOrderTotalCents } = require("../dist/index.js");

test("calculates total across multiple order items", () => {
  const total = calculateOrderTotalCents([
    { sku: "SKU-1", quantity: 2, unitPriceCents: 1500 },
    { sku: "SKU-2", quantity: 1, unitPriceCents: 2500 }
  ]);
  assert.equal(total, 5500);
});

test("rejects negative quantities", () => {
  assert.throws(() => {
    calculateOrderTotalCents([{ sku: "SKU-BAD", quantity: -1, unitPriceCents: 500 }]);
  }, /non-negative/);
});
