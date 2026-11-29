# HauntSplit — spec

Category: **Costume Contest** (Kiroween 2026)
Status: implemented 2026-11-29 · Solo entrant: Finn Rin

## Requirements

### Requirement 1 — Groups and crew
**User Story:** As a party host, I want to name a group and add my friends with spooky avatars, so the split feels like part of the party, not a spreadsheet.

#### Acceptance Criteria
1. WHEN the app loads, THE SYSTEM SHALL show a group name (editable) and a currency selector (USD/CNY/EUR/GBP/JPY).
2. WHEN a member is added, THE SYSTEM SHALL require a non-empty name and assign a chosen spooky avatar (ghost, pumpkin, bat, witch, vampire, zombie, cat, spider).
3. WHEN a member with expenses is removed, THE SYSTEM SHALL refuse and explain why.

### Requirement 2 — Expenses
**User Story:** As a payer, I want to log what I spent, who paid, and who shares it, so nobody has to keep receipts in a group chat.

#### Acceptance Criteria
1. WHEN an expense is added, THE SYSTEM SHALL require a description, a positive amount, a payer, and at least one sharer.
2. WHEN the amount is entered, THE SYSTEM SHALL store it in integer cents (no float drift).
3. WHEN no custom split is given, THE SYSTEM SHALL split equally, distributing leftover cents 1¢ at a time to the first sharers so shares sum exactly to the total.
4. WHEN a custom split is given, THE SYSTEM SHALL reject it unless the parts sum exactly to the total.

### Requirement 3 — Balances and settlement
**User Story:** As a guest, I want to see at a glance who owes whom, and the fewest payments that settle everything.

#### Acceptance Criteria
1. WHEN expenses exist, THE SYSTEM SHALL compute each member's net balance (positive = owed, negative = owes).
2. WHEN balances are shown, THE SYSTEM SHALL produce a greedy minimal settlement plan (debtors pay creditors, largest first) that zeroes every balance.
3. WHEN the plan is applied to the balances, THE SYSTEM SHALL result in all-zero balances (property verified by test).

### Requirement 4 — Summary, sharing, persistence
**User Story:** As a host, I want to copy a plain-text summary into the group chat and have everything still there when I reopen the app.

#### Acceptance Criteria
1. WHEN "Copy summary" is pressed, THE SYSTEM SHALL copy a text summary (total, per-person balance, settlement plan) to the clipboard.
2. WHEN the app reloads, THE SYSTEM SHALL restore the group, members, and expenses from localStorage.
3. WHEN the app is offline, THE SYSTEM SHALL work end-to-end with no network calls.

### Requirement 5 — Costume (spooky UI)
**User Story:** As a judge, I want the spooky design to enhance the function, not decorate it.

#### Acceptance Criteria
1. WHEN the app renders, THE SYSTEM SHALL use a coherent haunted palette (near-black purple, pumpkin orange, ghost green) and spooky avatars/categories throughout.
2. WHEN a category is shown, THE SYSTEM SHALL show a thematic icon (food 🍕, drinks 🧪, decor 🕯️, tickets 🎟️, transport 🚗, lodging 🏚️, other 🕸️).
3. WHEN the demo party loads, THE SYSTEM SHALL show a complete, realistic party in one click so the demo can be recorded in under 3 minutes.

### Requirement 6 — Quality gates
1. `npm test` SHALL pass (6 tests, incl. the settlement property test).
2. `npm run build` SHALL pass (Vite).
3. The built app SHALL serve HTTP 200 with the correct title.
