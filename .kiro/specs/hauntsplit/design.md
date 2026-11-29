# HauntSplit — design

## Overview
A single-page web app (Vite + vanilla JS, no framework, no backend) that splits
group expenses with a Halloween costume. All state lives in `localStorage`
under key `hauntsplit-v1`, so the app works fully offline and needs no account.

## Architecture
```
index.html          — shell, forms, sections (group / crew / expense / balances / stats)
src/main.js         — DOM wiring, rendering, localStorage load/save
src/logic.js        — pure, tested logic: money, splits, balances, settlement, summary
src/style.css       — haunted theme (CSS variables, no external fonts/images)
tests/logic.test.mjs— node:test, 6 tests incl. settlement property test
```

## Key decisions
- **Money in integer cents.** Amounts are converted once (`toCents`, `Math.round(n*100)`)
  and never stored as floats. Equal splits use `floor(total/n)` + 1¢ remainder to the
  first sharers, so shares always sum exactly to the total.
- **Greedy minimal settlement.** Creditors and debtors are sorted largest-first;
  each step pays `min(debt, credit)`. This yields the fewest transfers a greedy
  pass can, and the test proves applying the plan zeroes every balance.
- **No framework.** Vanilla JS keeps the build tiny, the demo fast, and the
  offline story honest — there is nothing to fetch at runtime.
- **Costume is functional.** Avatars identify people at a glance in balances and
  settlement; category icons make the spending breakdown scannable; the orange/
  purple palette keeps contrast high in a dark room (a real Halloween party).

## Data model
```js
state = {
  group: { name: string, currency: "USD"|"CNY"|"EUR"|"GBP"|"JPY" },
  members: [{ id, name, avatar }],
  expenses: [{ id, description, cents, payerId, memberIds, split|null, category, date }],
}
```

## Error handling
- Invalid expense (empty description, non-positive amount, no sharers, bad custom
  split) throws with a human message; the UI shows it via `alert()` and adds nothing.
- Removing a member with expenses is refused with an explanation.
- `localStorage` parse failure falls back to an empty group instead of crashing.
- Clipboard failure falls back to showing the summary text in place.

## Testing strategy
- Unit tests for money conversion, equal-share exactness, balance + settlement
  (incl. the all-zero property), validation errors, and summary consistency.
- Manual demo path (also the video script): Load demo party → add one expense →
  check balances → copy summary. Must complete in under 3 minutes.
