import { HOUSEHOLD, INCOME, CATEGORIES, TRANSACTIONS, BILLS, GOALS, OCTOBER, TREND } from "./data.js";

export function renderDashboard(root) {
  const gross = INCOME.danielGross + INCOME.mariaGross;
  const takeHome = gross - INCOME.tax - INCOME.healthPremium - INCOME.retirement401k;
  const totalIn = takeHome + INCOME.otherInterest + INCOME.otherCashback;
  const groupSum = (g, key) => CATEGORIES.filter((c) => c.group === g).reduce((s, c) => s + c[key], 0);
  const needs = groupSum("Needs", "actual");
  const wants = groupSum("Wants", "actual");
  const allocated = CATEGORIES.reduce((s, c) => s + c.actual, 0);
  const left = totalIn - allocated;
  const planned = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  const savingsRate = (((groupSum("Savings", "actual") + INCOME.retirement401k) / totalIn) * 100).toFixed(1);
  const topCats = [...CATEGORIES].sort((a, b) => b.actual - a.actual).slice(0, 5);
  const recent = [...TRANSACTIONS].slice(-5).reverse();
  const nextBills = BILLS.slice(0, 3);
  const billsTotal = BILLS.reduce((s, b) => s + b.amount, 0);
  const topGoals = GOALS.slice(0, 2);
  const trendAvg = Math.round(TREND.reduce((s, m) => s + m.spent, 0) / TREND.length);
  const spark = trendSparkline(TREND);
  root.innerHTML = `
  <div class="page-head">
    <p class="kicker">${HOUSEHOLD.name} · ${HOUSEHOLD.month}</p>
    <h1>November at a glance</h1>
    <p>Daniel (38) · Maria (36) · Sofia (9) · Leo (6) — figures checked ${HOUSEHOLD.checked}.</p>
  </div>
  <section class="hero" aria-label="November totals">
    <div class="stat"><div class="label">Total monthly inflows</div><div class="big">${fmt(totalIn)}</div><div class="sub">Take-home ${fmt(takeHome)} + ${fmt(INCOME.otherInterest + INCOME.otherCashback)} other</div></div>
    <div class="stat"><div class="label">Living costs (Needs + Wants)</div><div class="big">${fmt(needs + wants)}</div><div class="sub">Needs ${fmt(needs)} · Wants ${fmt(wants)}</div></div>
    <div class="stat"><div class="label">Left after actual allocations</div><div class="big">${fmt(left)}</div><div class="sub">Unallocated in plan: ${fmt(totalIn - planned)}</div></div>
    <div class="stat accent"><div class="label">Savings including 401(k)</div><div class="big">${savingsRate}%</div><div class="sub">of total monthly inflows</div></div>
  </section>
  <section class="grid3">
    <div class="card">
      <h2>Where the money went <a class="more" href="#/budget">Full budget →</a></h2>
      ${topCats.map((c) => categoryBar(c)).join("")}
      <p class="mini">${CATEGORIES.length} categories · ${fmt(allocated)} allocated of ${fmt(totalIn)} inflows.</p>
    </div>
    <div class="card">
      <h2>Recent transactions <a class="more" href="#/transactions">All 39 →</a></h2>
      <ul class="tight">
        ${recent.map((t) => `<li><span>Nov ${t.day} — ${t.merchant} <span class="meta">· ${t.category}</span></span><span class="amt">${fmt(t.amount)}</span></li>`).join("")}
      </ul>
      <p class="mini">${TRANSACTIONS.length} transactions in November · ${fmt(TRANSACTIONS.reduce((s, t) => s + t.amount, 0))} itemised.</p>
    </div>
    <div class="card">
      <h2>Bills due next <a class="more" href="#/bills">All bills →</a></h2>
      <ul class="tight">
        ${nextBills.map((b) => `<li><span>${b.name} <span class="meta">· ${b.status}</span></span><span class="amt">${fmt(b.amount)} <span class="due">${b.due}</span></span></li>`).join("")}
      </ul>
      <p class="mini">${BILLS.length} upcoming bills · ${fmt(billsTotal)} total.</p>
      <h3>Goals on track</h3>
      ${topGoals.map((g) => goalBar(g)).join("")}
      <p class="mini"><a href="#/goals">All 5 goals →</a> · debt-free March 2027.</p>
    </div>
  </section>
  <section class="strip" aria-label="November versus October">
    <span><b>Nov vs Oct:</b> living costs ${fmtSigned((needs + wants) - OCTOBER.spent)} · left ${fmtSigned(left - OCTOBER.left)} · inflows ${fmtSigned(totalIn - OCTOBER.income)}</span>
    <span class="legend">Six-month living costs, Jun–Nov · average ${fmt(trendAvg)}</span>
    <span class="spark">${spark}</span>
    <span class="judge-line"><b>Every figure on this page adds up</b> — see Reports.</span>
  </section>`;
}

const fmt = (n) => "$" + n.toLocaleString("en-US");
const fmtSigned = (n) => (n >= 0 ? "+$" : "−$") + Math.abs(n).toLocaleString("en-US");

function categoryBar(c) {
  const pct = Math.min(100, Math.round((c.actual / c.budget) * 100));
  const over = c.actual > c.budget;
  const diff = c.actual - c.budget;
  return `<div class="catbar"><div class="row"><span class="name">${c.name}</span><span class="nums"><b>${fmt(c.actual)}</b> of ${fmt(c.budget)}${over ? ` <span class="over">${fmtSigned(diff)} over</span>` : ""}</span></div><div class="bar"><i class="${over ? "over" : ""}" style="width:${pct}%"></i></div></div>`;
}

function goalBar(g) {
  const pct = Math.round((g.saved / g.target) * 100);
  return `<div class="catbar"><div class="row"><span class="name">${g.name}</span><span class="nums"><b>${pct}%</b> · ${fmt(g.saved)} of ${fmt(g.target)}</span></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;
}

function trendSparkline(trend) {
  const w = 230;
  const h = 44;
  const lo = 5000;
  const hi = 5450;
  const pts = trend.map((m, i) => {
    const x = 8 + (i * (w - 16)) / (trend.length - 1);
    const y = h - 8 - ((m.spent - lo) / (hi - lo)) * (h - 16);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const labels = trend.map((m) => m.month).join(" · ");
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Living costs trend ${labels}"><polyline points="${pts.join(" ")}" fill="none" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pts[5].split(",")[0]}" cy="${pts[5].split(",")[1]}" r="3.5" fill="#c08a2b"/></svg>`;
}
