# How Kiro was used — HauntSplit (Kiroween 2026, Costume Contest)

**Honest summary up front:** this build used Kiro's *workflow* — specs, steering,
hooks, and a custom agent — but **no Kiro credits and no Kiro IDE/CLI session**.
The credit request requires a selfie + government ID check, with requests due
Dec 1 12:00 PT and up to 48 hours of review; that did not fit a build started
Nov 29 with a Dec 4 deadline, and the entrant does not do ID-verification flows
for competitions. The code was written by an AI coder following Kiro's
spec-driven process by hand. Nothing in this write-up claims otherwise.

## 1. Spec-driven development (the core of the build)
The build started in `/.kiro/specs/hauntsplit/` before any UI code existed:
- `requirements.md` — 6 requirements in EARS format (groups/crew, expenses,
  balances/settlement, summary/persistence, spooky UI, quality gates), each with
  acceptance criteria a test can check.
- `design.md` — architecture (Vite + vanilla JS, no backend), the integer-cents
  decision, the greedy settlement algorithm, the data model, and error handling.
- `tasks.md` — 8 implementation tasks, checked off as they landed; the 3
  submission tasks (GitHub, hosting/video, Devpost) are left open for the entrant.

**How it helped vs vibe coding:** the settlement bug class was caught *in the
spec*, not in the demo. Requirement 2.3 ("shares must sum exactly to the total")
forced the remainder-cent rule before any code was written; the equivalent
vibe-coded version would have shown $12.499999 in the demo. The spec also kept
scope honest: a custom-split editor was cut at design time because the equal
split + settlement plan already solves the demo.

## 2. Steering docs
`/.kiro/steering/` holds three persistent docs that every change was checked against:
- `product.md` — "one screen, one job", no accounts, demo-first (one click must
  produce a complete party).
- `tech.md` — integer cents only, pure logic DOM-free, no runtime CDNs, `/.kiro/`
  never in `.gitignore`.
- `structure.md` — file layout and the rule that `src/logic.js` never touches the
  DOM and `src/main.js` never implements money math.

The single biggest difference steering made: `tech.md`'s "pure logic DOM-free"
rule is why `npm test` can import the splitting code directly with `node --test`
and no browser — the tests run in under a second.

## 3. Agent hooks
`/.kiro/hooks/hooks.json` defines three hooks, mirroring what a Kiro IDE session
would run automatically:
- `test-before-commit` — `npm test` must pass before any commit.
- `build-check` — `npm run build` after every change to `src/` or `index.html`.
- `spec-check` — adding a feature requires a requirement + a tasks.md entry first.

In this build they were run manually at each step (the hook commands are exactly
what was executed for verification), which is the honest limit of a no-credits
build — the automation is specified and reproducible, not yet wired into an IDE.

## 4. Custom agent
`/.kiro/agents/haunt-qa.md` defines a QA agent whose only job is cent-exactness:
run the tests, confirm the settlement property test passes, confirm no float
money leaks in, and confirm avatars still identify people in balances. It is
the agent that would have caught a regression if the settlement code changed.

## 5. What was NOT used (and why)
- **Kiro IDE / CLI / Web / Crew:** not available without credits; no claim is made.
- **MCP:** no external service was needed — the app is offline by design.
- **Kiro powers / property-based testing:** the settlement *property* test
  (applying the plan zeroes every balance) plays the PBT role here, but it is a
  hand-written property test under `node:test`, not Kiro PBT.
- **Kiro credits:** not requested, for the ID-check reason above.

## 6. What the judges should take from this
The submission is a genuine spec-driven build: the spec exists, the code follows
it, the tests prove the hardest requirement, and the write-up does not over-claim.
If Kiro credits become available, the next step is to run the same spec through
Kiro IDE with the hooks wired in — the repo is already structured for exactly that.
