import test from "node:test";
import assert from "node:assert/strict";
import {
  toCents, formatMoney, equalShares, computeBalances, settlePlan,
  validateExpense, totalSpent, shareSummary,
} from "../src/logic.js";

test("toCents rounds to integer cents and rejects bad input", () => {
  assert.equal(toCents("42.50"), 4250);
  assert.equal(toCents(10.005), 1001); // banker's rounding via Math.round on *100
  assert.throws(() => toCents(0), /positive/);
  assert.throws(() => toCents(-5), /positive/);
  assert.throws(() => toCents("abc"), /positive/);
});

test("formatMoney handles sign and currency symbols", () => {
  assert.equal(formatMoney(4250, "USD"), "$42.50");
  assert.equal(formatMoney(-1250, "CNY"), "-¥12.50");
  assert.equal(formatMoney(0), "$0.00");
});

test("equalShares sums exactly to the total, remainder to the first sharers", () => {
  const s = equalShares(100, ["a", "b", "c"]);
  assert.deepEqual(s, { a: 34, b: 33, c: 33 });
  assert.equal(Object.values(s).reduce((x, y) => x + y, 0), 100);
  assert.deepEqual(equalShares(100, ["a", "b"]), { a: 50, b: 50 });
});

test("computeBalances + settlePlan: 3-person party settles in 2 payments", () => {
  const members = [{ id: "a" }, { id: "b" }, { id: "c" }];
  const expenses = [
    { cents: 9000, payerId: "a", memberIds: ["a", "b", "c"] }, // 3000 each
    { cents: 3000, payerId: "b", memberIds: ["a", "b", "c"] }, // 1000 each
  ];
  const bal = computeBalances(members, expenses);
  assert.deepEqual(bal, { a: 5000, b: -1000, c: -4000 });
  const plan = settlePlan(bal);
  assert.deepEqual(plan, [
    { from: "c", to: "a", cents: 4000 },
    { from: "b", to: "a", cents: 1000 },
  ]);
  // Plan must zero out every balance.
  const after = { ...bal };
  for (const p of plan) { after[p.from] += p.cents; after[p.to] -= p.cents; }
  assert.deepEqual(after, { a: 0, b: 0, c: 0 });
});

test("validateExpense rejects empty description, no sharers, bad split", () => {
  assert.throws(() => validateExpense({ description: " ", amount: 10, payerId: "a", memberIds: ["a"] }), /Description/);
  assert.throws(() => validateExpense({ description: "x", amount: 10, payerId: "a", memberIds: [] }), /At least one/);
  assert.throws(
    () => validateExpense({ description: "x", amount: 10, payerId: "a", memberIds: ["a", "b"], split: { a: 400, b: 400 } }),
    /must equal/,
  );
  const ok = validateExpense({ description: " pizza ", amount: "20", payerId: "a", memberIds: ["a", "b"] });
  assert.equal(ok.cents, 2000);
  assert.equal(ok.description, "pizza");
});

test("totalSpent and shareSummary are consistent", () => {
  const members = [{ id: "a", name: "Mia", avatar: "witch" }, { id: "b", name: "Leo", avatar: "pumpkin" }];
  const expenses = [{ cents: 5000, payerId: "a", memberIds: ["a", "b"], category: "food" }];
  assert.equal(totalSpent(expenses), 5000);
  const s = shareSummary({ name: "Party", currency: "USD" }, members, expenses);
  assert.match(s, /Haunted House Party|Party/);
  assert.match(s, /Leo → Mia: \$25\.00/);
});
