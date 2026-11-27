import { INCOME, CATEGORIES, UTILITY_SPLIT, TRANSPORT_SPLIT } from "./data.js";

export function renderBudget(root) {
  renderBudgetPage(root, false);
}

function renderBudgetPage(root, overOnly) {
  const groups = ["Needs", "Wants", "Savings", "Debt"];
  const gross = INCOME.danielGross + INCOME.mariaGross;
  const takeHome = gross - INCOME.tax - INCOME.healthPremium - INCOME.retirement401k;
  const totalIn = takeHome + INCOME.otherInterest + INCOME.otherCashback;
  const budgetTotal = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  const actualTotal = CATEGORIES.reduce((s, c) => s + c.actual, 0);
  const groupSum = (g, key) => CATEGORIES.filter((c) => c.group === g).reduce((s, c) => s + c[key], 0);
  const needs = groupSum("Needs", "actual");
  const wants = groupSum("Wants", "actual");
  const saveDebt = groupSum("Savings", "actual") + groupSum("Debt", "actual");
  const left = totalIn - actualTotal;
  const rows = groups.map((g) => {
    const cats = CATEGORIES.filter((c) => c.group === g).filter((c) => !overOnly || c.actual > c.budget);
    if (cats.length === 0) return "";
    const gb = groupSum(g, "budget");
    const ga = groupSum(g, "actual");
    return `<tr class="group"><td>${g}</td><td class="num">${fmt(gb)}</td><td class="num">${fmt(ga)}</td><td class="num ${ga - gb > 0 ? "neg" : ga - gb < 0 ? "pos" : ""}">${fmtSigned(ga - gb)}</td><td></td></tr>` +
      cats.map((c) => categoryRow(c)).join("");
  }).join("");
  root.innerHTML = `
  <div class="page-head">
    <p class="kicker">20 categories · November 2026</p>
    <h1>The budget, category by category</h1>
    <p>Every dollar the Riveras planned to spend, against what they actually spent. <b>Budget ${fmt(budgetTotal)} · actual ${fmt(actualTotal)} · ${fmtSigned(actualTotal - budgetTotal)} over plan.</b> Over-budget rows are marked in brick red.</p>
  </div>
  <div class="card">
    <h2>50/30/20 — the month against the rule</h2>
    <div class="splitbar" role="img" aria-label="Needs 53 percent, wants 19 percent, savings and debt 19 percent, unallocated 9 percent">
      <span class="needs" style="width:53.1%">Needs 53%</span><span class="wants" style="width:19.2%">Wants 19%</span><span class="save" style="width:19.2%">Save+Debt 19%</span><span class="left" style="width:8.5%">Left 9%</span>
    </div>
    <p class="legend"><b>Needs ${fmt(needs)} — 53.1% of ${fmt(totalIn)} inflows, ${fmt(needs - 3650)} over the 50% target of ${fmt(3650)}.</b> Wants ${fmt(wants)} — 19.2%, ${fmt(2190 - wants)} under the 30% target. Savings + debt ${fmt(saveDebt)} — 19.2%, ${fmt(1460 - saveDebt)} under the 20% target. ${fmt(left)} (8.5%) stayed unallocated.</p>
  </div>
  <div class="card" style="margin-top:12px">
    <div class="controls">
      <label><input type="checkbox" id="over-only" ${overOnly ? "checked" : ""}> Show over-budget categories only</label>
      <span class="legend">${CATEGORIES.filter((c) => c.actual > c.budget).length} of ${CATEGORIES.length} categories ran over budget.</span>
    </div>
    <table>
      <thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Actual</th><th class="num">Left</th><th>Progress</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="total"><td>Total</td><td class="num">${fmt(budgetTotal)}</td><td class="num">${fmt(actualTotal)}</td><td class="num neg">${fmtSigned(actualTotal - budgetTotal)}</td><td></td></tr></tfoot>
    </table>
    <p class="mini">Left after actual allocations: <b>${fmt(left)}</b> · Unallocated in plan: <b>${fmt(totalIn - budgetTotal)}</b> · Total monthly inflows ${fmt(totalIn)}.</p>
  </div>`;
  document.getElementById("over-only").addEventListener("change", (e) => {
    renderBudgetPage(root, e.target.checked);
  });
}

const fmt = (n) => "$" + n.toLocaleString("en-US");
const fmtSigned = (n) => (n > 0 ? "+$" : n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US");

function categoryRow(c) {
  const left = c.budget - c.actual;
  const pct = Math.min(100, Math.round((c.actual / c.budget) * 100));
  const over = c.actual > c.budget;
  let detail = "";
  if (c.name === "Utilities") {
    detail = `<small>Budget: electric $${UTILITY_SPLIT.budget.electric} · water $${UTILITY_SPLIT.budget.water} · internet $${UTILITY_SPLIT.budget.internet} — Actual: electric $${UTILITY_SPLIT.actual.electric} · water $${UTILITY_SPLIT.actual.water} · internet $${UTILITY_SPLIT.actual.internet}</small>`;
  }
  if (c.name === "Transport") {
    detail = `<small>Budget: car $${TRANSPORT_SPLIT.budget.carPayment} · insurance $${TRANSPORT_SPLIT.budget.carInsurance} · fuel $${TRANSPORT_SPLIT.budget.fuel} — Actual: fuel $${TRANSPORT_SPLIT.actual.fuel}</small>`;
  }
  if (c.note && !detail) detail = `<small>${c.note}</small>`;
  return `<tr class="${over ? "over" : ""}"><td>${c.name}${detail}</td><td class="num">${fmt(c.budget)}</td><td class="num">${fmt(c.actual)}</td><td class="num ${left < 0 ? "neg" : left > 0 ? "pos" : ""}">${left === 0 ? "$0" : fmtSigned(left)}</td><td><div class="bar"><i class="${over ? "over" : ""}" style="width:${pct}%"></i></div></td></tr>`;
}
