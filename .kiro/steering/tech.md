# Tech steering — HauntSplit

## Stack
- Vite 6 + vanilla JavaScript (ES modules), no framework, no backend, no runtime deps.
- Node 24, `node --test` for tests. No test framework dependency.
- Money: integer cents everywhere. `toCents()` is the only place floats enter.

## Conventions
- Pure logic lives in `src/logic.js` and must stay DOM-free so `node --test` can
  import it directly. DOM code lives in `src/main.js` only.
- Every new pure function gets a test in `tests/logic.test.mjs` before it is wired
  into the UI. The settlement property test (plan zeroes every balance) is the
  highest-value test in the repo — never delete it.
- No external fonts, images, or CDNs at runtime. The app must work offline.
- Keep `/.kiro/` out of `.gitignore` — Kiroween disqualifies repos that hide it.
- `.gitignore` must ignore only `node_modules/` and `dist/`.
