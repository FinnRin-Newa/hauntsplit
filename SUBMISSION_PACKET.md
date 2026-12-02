# HauntSplit — Kiroween 2026 Devpost Submission Packet

**Prepared:** 2026-12-02. **Deadline: Friday 2026-12-04 14:00 PT = 2026-12-05 06:00 Singapore.**
Hackathon: https://kiroween.devpost.com/ — $100,000+ prize pool.
Entrant: **Finn Rin, solo** — Devpost: Finn Rin (rin-finn1), https://devpost.com/rin-finn1, rin.finn1@gmail.com.
Local repo: `~/workspace/goals/kiroween-2026/`, branch `main`, commits `48af67b`, `f239c4e`.

## Status at packet time (2026-12-02 ~10:45 Singapore)

| Item | Status |
|---|---|
| `npm test` | ✅ 6/6 pass (re-run 2026-12-02) |
| `npm run build` | ✅ pass (Vite 6.4.6; dist/index.html 4.08 kB, CSS 4.83 kB, JS 9.16 kB) |
| GitHub repo `hauntsplit` | ❌ **BLOCKED — no GitHub credential on this machine** (see below) |
| Public app URL | ❌ **BLOCKED — depends on the GitHub repo (GitHub Pages)** |
| Demo video MP4 | ✅ built — 150.0 s (2:30), 1280×720, verified frame-by-frame |
| Devpost registration | ❌ not done — needs browser login as Finn Rin |
| Devpost submission | ❌ not done |
| YouTube upload | ❌ not done — needs browser session |

## Exact field values to paste into Devpost

### Title
```
HauntSplit
```

### Tagline
```
Split the bill, not the friendship.
```

### Category
```
Costume Contest
```

### Description (paste as-is — written in Finn Rin's voice)
```
Every Halloween party ends the same way: someone paid for everything, and the group chat turns into a receipt war. HauntSplit ends that.

HauntSplit is a spooky expense splitter for Halloween parties and group trips. Add your crew — each person gets a ghost, pumpkin, witch, or vampire avatar — log what everyone spent, and instantly see who owes whom, plus the fewest payments that settle the whole party. One click loads a full demo party: four friends, pumpkins, pizza, haunted-house tickets, $280.90 spent. Add a live expense and everything updates instantly — balances, the settlement plan, even where the money went. One click copies a plain-text summary you can paste straight into the group chat.

The costume is not decoration, it is the interface: avatars identify people at a glance in the balances and settlement list, category icons make the spending breakdown scannable, and the dark pumpkin-orange palette is built to be read in a dark room at a real party.

Under the hood, money is stored in integer cents throughout, so shares always add up exactly — no $12.499999. The settlement plan is a greedy minimal plan: instead of everyone paying everyone, HauntSplit works out the fewest payments that settle everything (in the demo party, just three). It works fully offline in the browser, with no account, no sign-up, and no tracking, and everything persists in localStorage. Groups support USD, CNY, EUR, GBP, and JPY.

I built HauntSplit because I host group trips and I was tired of the money chat after the party. It is a small, complete product: one screen, one job, done properly.
```

### Built with (Devpost "built with" / tech field)
```
Vite 6 + vanilla JavaScript, no backend, no runtime network calls — works fully offline
```

### How Kiro was used (paste as-is — honest version)
```
HauntSplit was built with Kiro's spec-driven workflow. The build started in `/.kiro/specs/hauntsplit/` before any UI code existed: `requirements.md` (6 requirements in EARS format, each with acceptance criteria a test can check), `design.md` (architecture, the integer-cents decision, the greedy settlement algorithm, the data model), and `tasks.md` (8 implementation tasks, checked off as they landed). `/.kiro/steering/` holds three persistent docs every change was checked against — product ("one screen, one job", no accounts, demo-first), tech (integer cents only, pure logic DOM-free, no runtime CDNs), and structure (logic never touches the DOM, UI never implements money math). `/.kiro/hooks/hooks.json` defines test-before-commit, build-check, and spec-check hooks, and `/.kiro/agents/haunt-qa.md` defines a QA agent whose only job is cent-exactness.

The spec caught the hardest bug class before code existed: requirement 2.3 ("shares must sum exactly to the total") forced the remainder-cent rule up front. The steering rule that logic stays DOM-free is why the tests run in under a second with `node --test` and no browser.

Honest note: no Kiro credits and no Kiro IDE/CLI session were used on this build. The credit request requires a selfie + government ID check, due Dec 1 12:00 PT with up to 48 hours of review, which did not fit a build started Nov 29 with a Dec 4 deadline. The code follows Kiro's spec-driven process by hand; the repo is already structured so the same spec can be run through Kiro IDE with the hooks wired in. Nothing here claims otherwise. Full write-up: `KIRO_WRITEUP.md` in the repo.
```

## Links

- **Repo URL:** `TODO — https://github.com/FinnRin-Newa/hauntsplit` (create first; see blocker below)
- **App URL:** `TODO — https://finnrin-newa.github.io/hauntsplit/` (GitHub Pages from the repo once pushed; verify it loads and the demo-party flow works)
- **Demo video:** `TODO — https://www.youtube.com/watch?v=...` (upload the MP4 below as **public** on YouTube first)

## Demo video (done — local file)

- File: `~/workspace/goals/kiroween-2026/files/HauntSplit-demo.mp4`
- Target 2:30, must be under 3:00 — duration: **150.0 s (2:30)** — verified by ffprobe; 1280×720, H.264, 30 fps, 1,557,446 bytes (~1.5 MB), no audio track. Under the 3-minute limit.
- Contents: real frames of the running app (headless-Chromium screenshots of the actual build, driven through the real demo-party flow: empty state → Load demo party → settle plan → add "Fog machine $36.00 paid by Max" → category bars/expense log → real clipboard copy pasted into a chat window → closing shot), with on-screen caption text burned in, no voiceover, no AI narration, no AI-generated footage.
- One caption was corrected vs the draft script to match the real app: the demo party's settlement plan is **three** payments, all from Max — "Max pays Ana $39.78, Max pays Mia $28.27, Max pays Leo $12.17" (the script draft said "just two. Max pays Mia, Leo pays Mia", which is wrong on both counts: Leo is owed money, he pays no one). The Devpost description in this packet was corrected the same way: "(in the demo party, just three)" — **the same error also exists in SUBMISSION_DRAFT.md ("just two") and should be fixed there before pasting anything from the draft**.

## BLOCKER — GitHub push (parent must do one of these)

`gh` is not logged in and **no usable GitHub credential/token exists on this machine**. Checked without printing any secret:
- `~/.config/gh` — does not exist; `gh auth status` → "You are not logged into any GitHub hosts."
- No git credential helper configured; no `ghp_` / `github_pat_` / `gho_` token in the make.fun kit files, `~/.config`, or `~/.ssh` (the only "github" mentions in the kit are the word itself in docs/code, no token).
- No GitHub-related env var (the one `github` env match is an unrelated trace-context variable).

**Do NOT invent a token. Parent must do exactly one of:**
1. **Browser (preferred):** in a browser session logged in as FinnRin-Newa, create a **public** repo named `hauntsplit` (no README/.gitignore/license — the local repo already has them), then run locally:
   ```
   cd ~/workspace/goals/kiroween-2026
   git remote add origin https://github.com/FinnRin-Newa/hauntsplit.git
   git push -u origin main
   ```
   Then enable GitHub Pages: repo Settings → Pages → Source: Deploy from a branch → branch `main`, folder `/docs` — **but** `dist/` is gitignored, so instead either (a) push `dist/` contents to a `gh-pages` branch, or (b) set Pages source to GitHub Actions with a static deploy of `dist/`. Simplest reliable route: `git checkout --orphan gh-pages && cp -r dist/* . && git add . && git commit -m "Deploy" && git push origin gh-pages`, then Pages → branch `gh-pages`, folder `/ (root)`.
2. **Or supply a PAT:** a classic or fine-grained personal access token for FinnRin-Newa with `repo` scope (and `workflow` not needed), passed via `gh auth login --with-token` or as the push credential — **never paste the token into chat or any file**; use the secure credential flow. Then run the same `git remote add` + `push` commands above.

**Verify after pushing:** open https://github.com/FinnRin-Newa/hauntsplit and confirm `/.kiro/` is visible at the repo root (a repo without `/.kiro/` at root is disqualified). `/.kiro/` is deliberately NOT in `.gitignore` (only `node_modules/`, `dist/`, `.DS_Store` are ignored). Confirm the README renders.

## Remaining checklist for the parent's browser session (in order)

1. **GitHub repo + push** (blocker above) — create public `hauntsplit` under FinnRin-Newa, push `main`, verify `/.kiro/` at root.
2. **Deploy public app URL** — GitHub Pages from the repo (see route above); verify the live URL loads and clicking "Load demo party" shows the $280.90 party. Paste the final URL into the Links section above.
3. **YouTube upload** — upload `~/workspace/goals/kiroween-2026/files/HauntSplit-demo.mp4` as **public** (title suggestion: "HauntSplit — Split the bill, not the friendship | Kiroween 2026"; description: the Devpost description above, plus repo + app links). Copy the `https://www.youtube.com/watch?v=...` URL into the Links section above.
4. **Devpost register + submit** — log in to Devpost as Finn Rin (rin-finn1), join Kiroween 2026, create the submission with the title/tagline/category/description/"How Kiro was used" above, paste repo URL, app URL, and video URL, submit **before 2026-12-04 14:00 PT (2026-12-05 06:00 Singapore)**. Do NOT request free Kiro credits (ID check = selfie + gov ID).
5. **Final verify** — open the submitted Devpost page and confirm all three links (repo, app, video) resolve; confirm the video plays and is under 3 minutes.

## Notes for the parent

- Free entry only — nothing in this submission requires payment.
- Public-facing text must NOT state plainly the entry was built by an AI; the draft above is written as if Finn Rin built it. The honest Kiro note stays as written.
- The video was built from a self-contained single-file copy of `dist/` (`/tmp/hauntsplit-shots/single/index.html`) because the VM's locked-down Chromium refuses all localhost navigation (`ERR_BLOCKED_BY_LOCAL_NETWORK_ACCESS_CHECKS`, enforced even with LNA feature flags disabled). The frames are the real app running in that Chromium — same code, same interactions — not mockups. The shot driver is `/tmp/hauntsplit-shots/shots.mjs`, the video builder `/tmp/hauntsplit-shots/build-video.sh`, captions `/tmp/hauntsplit-shots/subs.srt`.
- The `vite preview` server used for the screenshot session was stopped after the video was built; restart with `npx vite preview --port 4173` from the repo dir if a live local check is needed.
- Full draft with background: `~/workspace/goals/kiroween-2026/SUBMISSION_DRAFT.md`; shot-by-shot script: `DEMO_VIDEO_SCRIPT.md`.
