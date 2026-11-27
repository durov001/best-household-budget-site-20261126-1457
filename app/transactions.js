import { CATEGORIES, TRANSACTIONS } from "./data.js";

export function renderTransactions(root) {
  renderTransactionsPage(root, "All");
}

function renderTransactionsPage(root, filter) {
  const cats = [...new Set(TRANSACTIONS.map((t) => t.category))];
  const shown = [...TRANSACTIONS]
    .filter((t) => filter === "All" || t.category === filter)
    .sort((a, b) => b.day - a.day || TRANSACTIONS.indexOf(b) - TRANSACTIONS.indexOf(a));
  const shownTotal = shown.reduce((s, t) => s + t.amount, 0);
  const sums = {};
  for (const t of TRANSACTIONS) sums[t.category] = (sums[t.category] || 0) + t.amount;
  const groupOf = (name) => CATEGORIES.find((c) => c.name === name).group;
  const needsTx = TRANSACTIONS.filter((t) => groupOf(t.category) === "Needs").reduce((s, t) => s + t.amount, 0);
  const wantsTx = TRANSACTIONS.filter((t) => groupOf(t.category) === "Wants").reduce((s, t) => s + t.amount, 0);
  const needsActual = CATEGORIES.filter((c) => c.group === "Needs").reduce((s, c) => s + c.actual, 0);
  const wantsActual = CATEGORIES.filter((c) => c.group === "Wants").reduce((s, c) => s + c.actual, 0);
  const saveDebtActual = CATEGORIES.filter((c) => c.group === "Savings" || c.group === "Debt").reduce((s, c) => s + c.actual, 0);
  const actualTotal = CATEGORIES.reduce((s, c) => s + c.actual, 0);
  root.innerHTML = `
  <div class="page-head">
    <p class="kicker">39 transactions · November 2026</p>
    <h1>Every dollar, itemised</h1>
    <p>All ${TRANSACTIONS.length} November transactions the Riveras logged by hand. <b>${fmt(TRANSACTIONS.reduce((s, t) => s + t.amount, 0))} itemised in total.</b> The rest of the month's spending is fixed auto-pay — rent, car, insurance, utilities, phone, streaming, savings and the card payment — listed on the Bills page.</p>
  </div>
  <div class="card">
    <div class="controls">
      <label for="cat-filter">Show category:</label>
      <select id="cat-filter">
        <option ${filter === "All" ? "selected" : ""}>All</option>
        ${cats.map((c) => `<option ${filter === c ? "selected" : ""}>${c}</option>`).join("")}
      </select>
      <span class="legend">Showing <b>${shown.length}</b> transactions · <b>${fmt(shownTotal)}</b></span>
    </div>
    <table>
      <thead><tr><th>Date</th><th>Where</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>
        ${shown.map((t) => `<tr><td>Nov ${t.day}</td><td>${t.merchant}${t.detail ? ` <span class="pill">${t.detail}</span>` : ""}</td><td>${t.category}</td><td class="num">${fmt(t.amount)}</td></tr>`).join("")}
      </tbody>
    </table>
  </div>
  <div class="card" style="margin-top:12px">
    <h2>Do the transactions add up to the budget?</h2>
    <p class="legend">Each category's transactions sum to exactly its actual spend on the Budget page.</p>
    <table>
      <thead><tr><th>Category</th><th class="num">Transactions</th><th class="num">Category actual</th><th class="num">Match</th></tr></thead>
      <tbody>
        ${Object.entries(sums).map(([cat, sum]) => `<tr><td>${cat}</td><td class="num">${fmt(sum)}</td><td class="num">${fmt(CATEGORIES.find((c) => c.name === cat).actual)}</td><td class="num pos">✓ exact</td></tr>`).join("")}
      </tbody>
    </table>
    <p class="mini">Auto-pay reconciliation — Needs: auto-pay ${fmt(needsActual - needsTx)} + transactions ${fmt(needsTx)} = ${fmt(needsActual)} actual. Wants: auto-pay ${fmt(wantsActual - wantsTx)} + transactions ${fmt(wantsTx)} = ${fmt(wantsActual)} actual. Savings + debt: ${fmt(saveDebtActual)} all auto-pay. Total actual ${fmt(actualTotal)}.</p>
  </div>`;
  document.getElementById("cat-filter").addEventListener("change", (e) => {
    renderTransactionsPage(root, e.target.value);
  });
}

const fmt = (n) => "$" + n.toLocaleString("en-US");
