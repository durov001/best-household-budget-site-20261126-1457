import { BILLS, GOALS } from "./data.js";

export function renderGoals(root) {
  const totalTarget = GOALS.filter((g) => g.target).reduce((s, g) => s + g.target, 0);
  const totalSaved = GOALS.filter((g) => g.target).reduce((s, g) => s + g.saved, 0);
  const card = GOALS.find((g) => g.balance !== undefined);
  root.innerHTML = `
  <div class="page-head">
    <p class="kicker">5 goals · ${fmt(totalSaved)} saved toward ${fmt(totalTarget)}</p>
    <h1>What the family is saving for</h1>
    <p>Four savings goals and one debt to kill. <b>${fmt(totalSaved)} saved of ${fmt(totalTarget)} in targets.</b> Every goal shows its monthly contribution and the month it lands.</p>
  </div>
  <div class="grid3" style="grid-template-columns: 1fr 1fr;">
    ${GOALS.map((g) => goalCard(g)).join("")}
  </div>
  <div class="card" style="margin-top:12px">
    <h2>Debt-free March 2027</h2>
    <p class="legend">The credit card started November at ${fmt(card.startedFrom)} and stands at ${fmt(card.balance)} after ${fmt(card.startedFrom - card.balance)} paid off. At ${fmt(card.monthly)} a month it takes <b>${card.paymentsLeft} more payments — December, January, February, March</b> — and the card is clear. After that, the ${fmt(card.monthly)} a month rolls into the emergency fund, which then fills in <b>June 2027</b> instead of August.</p>
    <h3>Bills due soon</h3>
    <ul class="tight">
      ${BILLS.slice(0, 3).map((b) => `<li><span>${b.name} <span class="meta">· ${b.status}</span></span><span class="amt">${fmt(b.amount)} <span class="due">${b.due}</span></span></li>`).join("")}
    </ul>
    <p class="mini"><a href="#/bills">All 9 upcoming bills →</a></p>
  </div>`;
}

const fmt = (n) => "$" + n.toLocaleString("en-US");

function goalCard(g) {
  if (g.balance !== undefined) {
    const paid = g.startedFrom - g.balance;
    const pct = Math.round((paid / g.startedFrom) * 100);
    return `<div class="card goal"><div class="row"><span class="name">${g.name}</span><span><b>${pct}%</b> paid off</span></div><div class="bar"><i style="width:${pct}%"></i></div><div class="meta">${fmt(g.balance)} left to pay · ${fmt(paid)} already paid · ${fmt(g.monthly)} a month · ${g.paymentsLeft} payments left → debt-free ${g.doneBy}. ${g.note}</div></div>`;
  }
  const pct = Math.round((g.saved / g.target) * 100);
  return `<div class="card goal"><div class="row"><span class="name">${g.name}</span><span><b>${pct}%</b></span></div><div class="bar"><i style="width:${pct}%"></i></div><div class="meta">${fmt(g.saved)} of ${fmt(g.target)} · ${fmt(g.monthly)} a month · ${g.monthsLeft} months left → ${g.doneBy}. ${g.note}</div></div>`;
}
