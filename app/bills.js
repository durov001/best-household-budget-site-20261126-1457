import { BILLS, GOALS } from "./data.js";

export function renderBills(root) {
  renderBillsPage(root, "All");
}

function renderBillsPage(root, filter) {
  const shown = BILLS.filter((b) => filter === "All" || b.status === filter);
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  const shownTotal = shown.reduce((s, b) => s + b.amount, 0);
  root.innerHTML = `
  <div class="page-head">
    <p class="kicker">9 upcoming bills · December 2026</p>
    <h1>Nothing due catches this family by surprise</h1>
    <p>Every December bill, its due date, and its status. <b>${BILLS.length} upcoming bills · ${fmt(total)} total.</b></p>
  </div>
  <div class="card">
    <div class="controls btnrow" role="group" aria-label="Filter bills by status">
      ${["All", "Scheduled", "Auto-pay", "Pending"].map((s) => `<button class="chip" data-status="${s}" aria-pressed="${filter === s}">${s}</button>`).join("")}
      <span class="legend">Showing <b>${shown.length}</b> bills · <b>${fmt(shownTotal)}</b></span>
    </div>
    <table>
      <thead><tr><th>Bill</th><th class="num">Amount</th><th>Due</th><th>Status</th><th>Note</th></tr></thead>
      <tbody>
        ${shown.map((b) => `<tr><td>${b.name}</td><td class="num">${fmt(b.amount)}</td><td><b>${b.due}</b></td><td><span class="pill ${b.status === "Pending" ? "pending" : b.status === "Auto-pay" ? "auto" : ""}">${b.status}</span></td><td>${b.note}</td></tr>`).join("")}
      </tbody>
      <tfoot><tr class="total"><td>Total upcoming</td><td class="num">${fmt(total)}</td><td></td><td></td><td>${BILLS.length} bills</td></tr></tfoot>
    </table>
  </div>
  <div class="card" style="margin-top:12px">
    <h2>Goals at a glance <a class="more" href="#/goals">All goals →</a></h2>
    <div class="goalstrip">
      ${GOALS.map((g) => goalMini(g)).join("")}
    </div>
  </div>`;
  root.querySelectorAll("button.chip").forEach((btn) => {
    btn.addEventListener("click", () => renderBillsPage(root, btn.dataset.status));
  });
}

const fmt = (n) => "$" + n.toLocaleString("en-US");

function goalMini(g) {
  if (g.balance !== undefined) {
    const paid = g.startedFrom - g.balance;
    const pct = Math.round((paid / g.startedFrom) * 100);
    return `<div class="mini-goal"><div class="name">${g.name}</div><div class="bar"><i style="width:${pct}%"></i></div><div class="nums"><b>${pct}%</b> paid off · ${fmt(g.balance)} left</div></div>`;
  }
  const pct = Math.round((g.saved / g.target) * 100);
  return `<div class="mini-goal"><div class="name">${g.name}</div><div class="bar"><i style="width:${pct}%"></i></div><div class="nums"><b>${pct}%</b> · ${fmt(g.saved)} of ${fmt(g.target)}</div></div>`;
}
