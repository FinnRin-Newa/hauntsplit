// Pure logic for HauntSplit — no DOM, no network, unit-tested.
// Money is stored in integer cents to avoid floating-point drift.

export const AVATARS = ["ghost", "pumpkin", "bat", "witch", "vampire", "zombie", "cat", "spider"];
export const AVATAR_EMOJI = { ghost: "👻", pumpkin: "🎃", bat: "🦇", witch: "🧙", vampire: "🧛", zombie: "🧟", cat: "🐈‍⬛", spider: "🕷️" };
export const CATEGORIES = ["food", "drinks", "decor", "tickets", "transport", "lodging", "other"];
export const CATEGORY_EMOJI = { food: "🍕", drinks: "🧪", decor: "🕯️", tickets: "🎟️", transport: "🚗", lodging: "🏚️", other: "🕸️" };
export const CURRENCIES = { USD: "$", CNY: "¥", EUR: "€", GBP: "£", JPY: "¥" };

export function toCents(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n) || n <= 0) throw new Error("Amount must be a positive number");
  return Math.round(n * 100);
}

export function formatMoney(cents, currency = "USD") {
  const sym = CURRENCIES[currency] || "$";
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${sym}${(abs / 100).toFixed(2)}`;
}

// Validate an expense before it is added. Returns a normalised expense or throws.
export function validateExpense({ description, amount, payerId, memberIds, split = null }) {
  if (!description || !String(description).trim()) throw new Error("Description is required");
  const cents = toCents(amount);
  if (!payerId) throw new Error("A payer is required");
  if (!Array.isArray(memberIds) || memberIds.length === 0) throw new Error("At least one person must share the expense");
  if (!memberIds.includes(payerId) && !split) {
    // Payer need not be a sharer (e.g. buying a gift) — allowed, split is explicit.
  }
  if (split) {
    const total = Object.values(split).reduce((a, b) => a + b, 0);
    if (total !== cents) throw new Error(`Custom split (${total}¢) must equal the total (${cents}¢)`);
    for (const id of Object.keys(split)) if (!memberIds.includes(id)) throw new Error("Split contains a non-member");
  }
  return { description: String(description).trim(), cents, payerId, memberIds: [...memberIds], split: split ? { ...split } : null };
}

// Equal split of cents across n people, distributing the remainder 1¢ at a time
// to the first people in the list so the shares always sum exactly to the total.
export function equalShares(cents, memberIds) {
  const n = memberIds.length;
  const base = Math.floor(cents / n);
  const rem = cents - base * n;
  const out = {};
  memberIds.forEach((id, i) => { out[id] = base + (i < rem ? 1 : 0); });
  return out;
}

export function expenseShares(expense) {
  return expense.split || equalShares(expense.cents, expense.memberIds);
}

// balances[memberId] = net cents. Positive = others owe them, negative = they owe.
export function computeBalances(members, expenses) {
  const bal = {};
  members.forEach((m) => { bal[m.id] = 0; });
  for (const e of expenses) {
    const shares = expenseShares(e);
    bal[e.payerId] = (bal[e.payerId] || 0) + e.cents;
    for (const [id, share] of Object.entries(shares)) bal[id] = (bal[id] || 0) - share;
  }
  return bal;
}

// Greedy minimal settlement: debtors pay creditors, largest first.
// Returns [{from, to, cents}] with the fewest transfers this greedy approach yields.
export function settlePlan(balances) {
  const creditors = Object.entries(balances).filter(([, v]) => v > 0).map(([id, v]) => ({ id, v })).sort((a, b) => b.v - a.v);
  const debtors = Object.entries(balances).filter(([, v]) => v < 0).map(([id, v]) => ({ id, v: -v })).sort((a, b) => b.v - a.v);
  const plan = [];
  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const d = debtors[i], c = creditors[j];
    const amt = Math.min(d.v, c.v);
    if (amt > 0) plan.push({ from: d.id, to: c.id, cents: amt });
    d.v -= amt; c.v -= amt;
    if (d.v === 0) i++;
    if (c.v === 0) j++;
  }
  return plan;
}

export function totalSpent(expenses) {
  return expenses.reduce((a, e) => a + e.cents, 0);
}

export function perCategory(expenses) {
  const out = {};
  for (const e of expenses) out[e.category || "other"] = (out[e.category || "other"] || 0) + e.cents;
  return out;
}

export function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function shareSummary(group, members, expenses) {
  const bal = computeBalances(members, expenses);
  const plan = settlePlan(bal);
  const byId = Object.fromEntries(members.map((m) => [m.id, m]));
  const lines = [`🎃 ${group.name} — HauntSplit`, `Total spent: ${formatMoney(totalSpent(expenses), group.currency)}`, ""];
  for (const m of members) {
    const b = bal[m.id] || 0;
    lines.push(`${AVATAR_EMOJI[m.avatar] || "👻"} ${m.name}: ${b >= 0 ? `is owed ${formatMoney(b, group.currency)}` : `owes ${formatMoney(-b, group.currency)}`}`);
  }
  lines.push("", "Settle up:");
  if (!plan.length) lines.push("All settled — no one owes anyone. 🕸️");
  for (const p of plan) lines.push(`  ${byId[p.from]?.name} → ${byId[p.to]?.name}: ${formatMoney(p.cents, group.currency)}`);
  return lines.join("\n");
}
