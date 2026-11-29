# Structure steering — HauntSplit

```
hauntsplit/
├── index.html                  # app shell + forms
├── src/
│   ├── main.js                 # DOM wiring + localStorage (only place that touches the DOM)
│   ├── logic.js                # pure logic, DOM-free, tested
│   └── style.css               # haunted theme, CSS variables only
├── tests/logic.test.mjs        # node:test
├── .kiro/
│   ├── specs/hauntsplit/       # requirements.md, design.md, tasks.md
│   ├── steering/               # product.md, tech.md, structure.md (this file)
│   ├── hooks/                  # hooks.json — automated checks
│   └── agents/                 # custom agents
├── README.md / DEMO_VIDEO_SCRIPT.md / KIRO_WRITEUP.md
├── LICENSE (MIT)
└── package.json / vite.config.js
```

Rules:
- `src/logic.js` never imports DOM APIs. `src/main.js` never implements money math.
- New features start as a requirement in `.kiro/specs/hauntsplit/requirements.md`,
  then a task in `tasks.md`, then code. Vibe-coding a feature without a spec entry
  is a review failure, not a shortcut.
