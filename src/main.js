import {
  AVATARS, AVATAR_EMOJI, CATEGORIES, CATEGORY_EMOJI,
  computeBalances, settlePlan, totalSpent, perCategory,
  validateExpense, formatMoney, uid, shareSummary,
} from "./logic.js";

const KEY = "hauntsplit-v1";
const $ = (id) => document.getElementById(id);

function demoState() {
  const members = [
    { id: "m_mia", name: "Mia", avatar: "witch" },
    { id: "m_leo", name: "Leo", avatar: "pumpkin" },
    { id: "m_ana", name: "Ana", avatar: "ghost" },
    { id: "m_max", name: "Max", avatar: "vampire" },
  ];
  const expenses = [
    { id: uid("e"), description: "Pumpkins & decor", cents: 6850, payerId: "m_mia", memberIds: members.map((m) => m.id), category: "decor", date: Date.now() - 86400000 },
    { id: uid("e"), description: "Pizza & potions", cents: 9240, payerId: "m_leo", memberIds: members.map((m) => m.id), category: "food", date: Date.now() - 3600000 },
    { id: uid("e"), description: "Haunted house tickets", cents: 12000, payerId: "m_ana", memberIds: ["m_ana", "m_leo", "m_max"], category: "tickets", date: Date.now() },
  ];
  return { group: { name: "Haunted House Party", currency: "USD" }, members, expenses };
}

let state = load();
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch { /* fall through */ }
  return { group: { name: "Haunted House Party", currency: "USD" }, members: [], expenses: [] };
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

function memberName(id) { return state.members.find((m) => m.id === id)?.name || "Someone"; }

function render() {
  const { group, members, expenses } = state;
  $("groupName").value = group.name;
  $("currency").value = group.currency;
  $("statTotal").textContent = formatMoney(totalSpent(expenses), group.currency);
  $("statCount").textContent = String(expenses.length);
  $("statPeople").textContent = String(members.length);

  $("memberList").innerHTML = members.length ? "" : "<p class='hint'>No crew yet — add your first ghoul below, or load the demo party.</p>";
  for (const m of members) {
    const chip = document.createElement("span");
    chip.className = "member-chip";
    chip.innerHTML = `<span>${AVATAR_EMOJI[m.avatar] || "👻"} ${m.name}</span>`;
    const x = document.createElement("button");
    x.type = "button"; x.textContent = "✕"; x.title = `Remove ${m.name}`;
    x.onclick = () => {
      if (expenses.some((e) => e.payerId === m.id || e.memberIds.includes(m.id))) { alert(`${m.name} has expenses — clear them first.`); return; }
      state.members = state.members.filter((o) => o.id !== m.id); save(); render();
    };
    chip.appendChild(x); $("memberList").appendChild(chip);
  }

  const payerSel = $("expPayer");
  payerSel.innerHTML = members.map((m) => `<option value="${m.id}">${AVATAR_EMOJI[m.avatar]} ${m.name}</option>`).join("") || "<option value=''>— add crew first —</option>";
  const catSel = $("expCategory");
  catSel.innerHTML = CATEGORIES.map((c) => `<option value="${c}">${CATEGORY_EMOJI[c]} ${c}</option>`).join("");
  const split = $("splitList");
  split.innerHTML = "";
  for (const m of members) {
    const lab = document.createElement("label");
    lab.innerHTML = `<input type="checkbox" value="${m.id}" checked /> ${AVATAR_EMOJI[m.avatar]} ${m.name}`;
    split.appendChild(lab);
  }

  const bal = computeBalances(members, expenses);
  $("balances").innerHTML = members.length ? "" : "<p class='hint'>Add crew and expenses to see balances.</p>";
  for (const m of members) {
    const b = bal[m.id] || 0;
    const row = document.createElement("div");
    row.className = "balance-row";
    row.innerHTML = `<span>${AVATAR_EMOJI[m.avatar]} ${m.name}</span><span class="${b > 0 ? "owed" : b < 0 ? "owes" : "even"}">${b > 0 ? `is owed ${formatMoney(b, group.currency)}` : b < 0 ? `owes ${formatMoney(-b, group.currency)}` : "all settled 🎃"}</span>`;
    $("balances").appendChild(row);
  }

  const plan = settlePlan(bal);
  $("settlePlan").innerHTML = "";
  if (!plan.length) { const li = document.createElement("li"); li.textContent = "All settled — no one owes anyone. 🕸️"; $("settlePlan").appendChild(li); }
  for (const p of plan) {
    const li = document.createElement("li");
    li.textContent = `${memberName(p.from)} pays ${memberName(p.to)} ${formatMoney(p.cents, group.currency)}`;
    $("settlePlan").appendChild(li);
  }

  const cats = perCategory(expenses); const total = totalSpent(expenses) || 1;
  $("categoryBars").innerHTML = expenses.length ? "" : "<p class='hint'>No expenses yet.</p>";
  for (const [c, cents] of Object.entries(cats).sort((a, b) => b[1] - a[1])) {
    const row = document.createElement("div"); row.className = "bar-row";
    row.innerHTML = `<span>${CATEGORY_EMOJI[c]} ${c}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round((cents / total) * 100)}%"></div></div><span>${formatMoney(cents, group.currency)}</span>`;
    $("categoryBars").appendChild(row);
  }

  $("expenseList").innerHTML = expenses.length ? "" : "<li>No expenses buried yet.</li>";
  for (const e of [...expenses].reverse()) {
    const li = document.createElement("li");
    li.innerHTML = `<span>${CATEGORY_EMOJI[e.category || "other"]} <strong>${e.description}</strong> · paid by ${memberName(e.payerId)} · ${e.memberIds.length} sharers</span><span>${formatMoney(e.cents, group.currency)} <button class="del" type="button" aria-label="Delete">✕</button></span>`;
    li.querySelector(".del").onclick = () => { state.expenses = state.expenses.filter((o) => o.id !== e.id); save(); render(); };
    $("expenseList").appendChild(li);
  }
}

$("memberAvatar").innerHTML = AVATARS.map((a) => `<option value="${a}">${AVATAR_EMOJI[a]} ${a}</option>`).join("");

$("groupName").addEventListener("change", (e) => { state.group.name = e.target.value.trim() || "Haunted House Party"; save(); render(); });
$("currency").addEventListener("change", (e) => { state.group.currency = e.target.value; save(); render(); });

$("memberForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("memberName").value.trim(); if (!name) return;
  state.members.push({ id: uid("m"), name, avatar: $("memberAvatar").value });
  $("memberName").value = ""; save(); render();
});

$("expenseForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const memberIds = [...document.querySelectorAll("#splitList input:checked")].map((c) => c.value);
  try {
    const v = validateExpense({ description: $("expDesc").value, amount: $("expAmount").value, payerId: $("expPayer").value, memberIds });
    state.expenses.push({ id: uid("e"), ...v, category: $("expCategory").value, date: Date.now() });
    $("expDesc").value = ""; $("expAmount").value = ""; save(); render();
  } catch (err) { alert(err.message); }
});

$("demoBtn").addEventListener("click", () => { state = demoState(); save(); render(); });
$("newGroupBtn").addEventListener("click", () => {
  if (!confirm("Start a fresh haunt? This clears the current group.")) return;
  state = { group: { name: "New Haunt", currency: "USD" }, members: [], expenses: [] }; save(); render();
});
$("clearBtn").addEventListener("click", () => {
  if (!confirm("Clear all expenses? Members stay.")) return;
  state.expenses = []; save(); render();
});
$("copyBtn").addEventListener("click", async () => {
  const text = shareSummary(state.group, state.members, state.expenses);
  try { await navigator.clipboard.writeText(text); $("copyMsg").textContent = "Copied — paste it in your group chat. 🎃"; }
  catch { $("copyMsg").textContent = text; }
});

render();
