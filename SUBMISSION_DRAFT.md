# HauntSplit — Kiroween 2026 Devpost Submission Draft

**Status: DRAFT ONLY — nothing submitted, registered, pushed, or published.**
Prepared 2026-11-29. Deadline: **Friday 2026-12-04 14:00 PT = 2026-12-05 06:00 Singapore** (no extensions).
Hackathon: Kiroween 2026 — https://kiroween.devpost.com/ — $100,000+ prize pool (1st $30,000, 2nd $20,000, 3rd $10,000, each category $5,000, Best Demo $1,000, Best Startup $10,000).
Entrant: **Finn Rin, solo** — Devpost: Finn Rin (rin-finn1), https://devpost.com/rin-finn1, rin.finn1@gmail.com.

## Title
HauntSplit

## Tagline
Split the bill, not the friendship.

## Category
**Costume Contest** — a polished, spooky user interface that improves how the app works.

## Description (paste into Devpost — in Finn Rin's voice)

Every Halloween party ends the same way: someone paid for everything, and the group chat turns into a receipt war. HauntSplit ends that.

HauntSplit is a spooky expense splitter for Halloween parties and group trips. Add your crew — each person gets a ghost, pumpkin, witch, or vampire avatar — log what everyone spent, and instantly see who owes whom, plus the fewest payments that settle the whole party. One click loads a full demo party: four friends, pumpkins, pizza, haunted-house tickets, $280.90 spent. Add a live expense and everything updates instantly — balances, the settlement plan, even where the money went. One click copies a plain-text summary you can paste straight into the group chat.

The costume is not decoration, it is the interface: avatars identify people at a glance in the balances and settlement list, category icons make the spending breakdown scannable, and the dark pumpkin-orange palette is built to be read in a dark room at a real party.

Under the hood, money is stored in integer cents throughout, so shares always add up exactly — no $12.499999. The settlement plan is a greedy minimal plan: instead of everyone paying everyone, HauntSplit works out the fewest payments that settle everything (in the demo party, just three — all paid by Max). It works fully offline in the browser, with no account, no sign-up, and no tracking, and everything persists in localStorage. Groups support USD, CNY, EUR, GBP, and JPY.

I built HauntSplit because I host group trips and I was tired of the money chat after the party. It is a small, complete product: one screen, one job, done properly.

## What it does (built with)
- Vite 6 + vanilla JavaScript, no backend, no runtime network calls — works fully offline
- Groups with editable name + currency (USD/CNY/EUR/GBP/JPY)
- Crew members with spooky avatars; removal blocked if they have expenses
- Expenses: description, amount, payer, category, equal split with remainder cents distributed 1¢ at a time so shares sum exactly
- Live balances and a greedy minimal settlement plan
- Category spending bars, full expense log with delete
- One-click "Load demo party" (Haunted House Party: 4 people, 3 expenses, $280.90)
- Copyable plain-text summary for the group chat; localStorage persistence
- 6 unit tests (incl. a settlement property test: applying the plan zeroes every balance), all passing

## How Kiro was used (paste into Devpost — honest version)
HauntSplit was built with Kiro's spec-driven workflow. The build started in `/.kiro/specs/hauntsplit/` before any UI code existed: `requirements.md` (6 requirements in EARS format, each with acceptance criteria a test can check), `design.md` (architecture, the integer-cents decision, the greedy settlement algorithm, the data model), and `tasks.md` (8 implementation tasks, checked off as they landed). `/.kiro/steering/` holds three persistent docs every change was checked against — product ("one screen, one job", no accounts, demo-first), tech (integer cents only, pure logic DOM-free, no runtime CDNs), and structure (logic never touches the DOM, UI never implements money math). `/.kiro/hooks/hooks.json` defines test-before-commit, build-check, and spec-check hooks, and `/.kiro/agents/haunt-qa.md` defines a QA agent whose only job is cent-exactness.

The spec caught the hardest bug class before code existed: requirement 2.3 ("shares must sum exactly to the total") forced the remainder-cent rule up front. The steering rule that logic stays DOM-free is why the tests run in under a second with `node --test` and no browser.

Honest note: no Kiro credits and no Kiro IDE/CLI session were used on this build. The credit request requires a selfie + government ID check, due Dec 1 12:00 PT with up to 48 hours of review, which did not fit a build started Nov 29 with a Dec 4 deadline. The code follows Kiro's spec-driven process by hand; the repo is already structured so the same spec can be run through Kiro IDE with the hooks wired in. Nothing here claims otherwise. Full write-up: `KIRO_WRITEUP.md` in the repo.

## Links (placeholders — fill in when the manual steps below are done)
- **App URL:** `https://TODO-hauntsplit-public-url` (static hosting of `dist/`)
- **Repo URL:** `https://github.com/TODO/hauntsplit` (public, MIT, must contain `/.kiro/` at root — NOT in `.gitignore`)
- **Demo video:** `https://www.youtube.com/watch?v=TODO` (public, under 3 minutes — see `DEMO_VIDEO_SCRIPT.md`, target 2:30)

## Local repo (ready to push — NOT pushed)
- Path: `~/workspace/goals/kiroween-2026/`
- Git: initialised, branch `main`, local commit `f239c4e` (21 files, incl. all of `/.kiro/`), **no remote configured, nothing pushed**
- Intended public repo name: **hauntsplit** (owner: Finn Rin's GitHub account — to be created/connected at push time; do not invent an owner)
- `.gitignore` contains only `node_modules/`, `dist/`, `.DS_Store` — `/.kiro/` is deliberately NOT ignored (required: a repo without `/.kiro/` at root is disqualified)

## Remaining manual steps — checklist
1. **GitHub push** (can be done by Muse, needs a GitHub account/repo): create public repo `hauntsplit` on Finn Rin's GitHub, add it as remote, push `main`. Verify on github.com that `/.kiro/` is visible at the repo root and the README renders.
2. **Deploy public app URL** (can be done by Muse, no Rin input): host `dist/` on a public static host (e.g. GitHub Pages from the same repo, Netlify, or Vercel), verify the live URL loads and the demo-party flow works in a fresh browser.
3. **Devpost register + submit** (needs Rin's Devpost login — Rin said skip anything that needs him to click; do this when he is free): log in to Devpost as Finn Rin (rin-finn1), join Kiroween 2026, create the submission with the title/tagline/description/category above, paste the repo URL, app URL, and video URL, paste the "How Kiro was used" text, submit before 2026-12-04 14:00 PT. **Devpost registration is NOT done yet** — the earlier browser login attempt was stopped at Rin's request.
4. **YouTube demo video** (needs Rin — see below): record the 2:30 script in `DEMO_VIDEO_SCRIPT.md`, upload as public on YouTube, paste the URL into the submission. This is the only step that cannot be done without Rin.

## Verification (re-run 2026-11-29, Node v24.22.1)
- `npm test` — **6/6 pass, 0 fail**
- `npm run build` — **pass** (Vite 6.4.6, 204 ms; dist/index.html 4.08 kB, CSS 4.83 kB, JS 9.16 kB)
- `vite preview` + curl — **HTTP 200, 4,077 bytes, title "HauntSplit 🎃 — Split the bill, not the friendship"**, CSS and JS assets also HTTP 200. Server stopped afterwards.
- No login, registration, publishing, or account creation was attempted in preparing this draft.
