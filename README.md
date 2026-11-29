# HauntSplit 🎃 — Split the bill, not the friendship

**Kiroween 2026 · Costume Contest · Solo entrant: Finn Rin**
**Deadline: Friday 2026-12-04 14:00 PT (2026-12-05 06:00 Singapore) · $100,000+ prize pool**

## What it is
A spooky expense splitter for Halloween parties and group trips. Add the crew
(each with a ghost/pumpkin/witch avatar), log what everyone spent, and instantly
see who owes whom — plus the **fewest payments that settle everything**.

The problem is real and every group-trip host knows it: the money chat after a
party is a mess of screenshots and "you owe me $12.50… no, $12.49". HauntSplit
ends it in one screen, offline, with no account and no sign-up.

## Why Costume Contest
The spooky UI *is* the function: avatars identify people at a glance in the
balances and settlement list, category icons (🍕 food, 🧪 drinks, 🕯️ decor,
🎟️ tickets) make the spending breakdown scannable, and the dark pumpkin-orange
palette is built to be read in a dark room at a real Halloween party.

## Features
- Groups with editable name + currency (USD/CNY/EUR/GBP/JPY)
- Crew members with spooky avatars; removal blocked if they have expenses
- Expenses: description, amount, payer, category, equal split (remainder cents
  distributed 1¢ at a time so shares sum exactly) — money stored in integer cents
- Live balances (owed / owes / settled) and a greedy minimal settlement plan
- Category spending bars + full expense log with delete
- One-click **"Load demo party"** (Haunted House Party: 4 people, 3 expenses)
- Copy a plain-text summary for the group chat; everything persists in localStorage
- Works fully offline — no network calls, no accounts, no tracking

## Run it
```bash
npm install
npm test        # 6 unit tests, incl. the settlement property test
npm run build   # Vite production build -> dist/
npm run serve   # http://127.0.0.1:4173
# or: npm run dev  # http://127.0.0.1:5173
```

## Kiro usage (honest version)
See [KIRO_WRITEUP.md](KIRO_WRITEUP.md). Short version: the repo is structured
exactly as a Kiro spec-driven build — `/.kiro/specs/hauntsplit/` (requirements,
design, tasks), `/.kiro/steering/` (product/tech/structure), `/.kiro/hooks/`
(test-before-commit, build-check, spec-check), and a custom `haunt-qa` agent.
**No Kiro credits were used**: the credit request requires a selfie + government
ID check with a Dec 1 12:00 PT request deadline and up to 48h review, which did
not fit this build. The Kiro *workflow* (specs → steering → hooks → agent review)
shaped the build; the code was written by an AI coder following that workflow.

## Submission checklist (for the parent agent — NOT done here)
- [ ] Public GitHub repo with `/.kiro/` at root (NOT in `.gitignore`) + MIT LICENSE
- [ ] Working app URL (static hosting of `dist/`)
- [ ] Devpost registration (Finn Rin, solo, Costume Contest) + description
- [ ] Public YouTube demo < 3 min — see [DEMO_VIDEO_SCRIPT.md](DEMO_VIDEO_SCRIPT.md)
- [ ] Kiro write-up — see [KIRO_WRITEUP.md](KIRO_WRITEUP.md)
- [ ] Submit before 2026-12-04 14:00 PT — no extensions
