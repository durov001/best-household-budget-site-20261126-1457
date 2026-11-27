import { INCOME, CATEGORIES, OCTOBER, TREND } from "./data.js";

export function renderMonthComparison(root) {
  const gross = INCOME.danielGross + INCOME.mariaGross;
  const takeHome = gross - INCOME.tax - INCOME.healthPremium - INCOME.retirement401k;
  const totalIn = takeHome + INCOME.otherInterest + INCOME.otherCashback;
  const groupSum = (g, key) => CATEGORIES.filter((c) => c.group === g).reduce((s, c) => s + c[key], 0);
  const spent = groupSum("Needs", "actual") + groupSum("Wants", "actual");
  const savedDebt = groupSum("Savings", "actual") + groupSum("Debt", "actual");
  const left = totalIn - (spent + savedDebt);
  const trendTotal = TREND.reduce((s, m) => s + m.spent, 0);
  const trendAvg = Math.round(trendTotal / TREND.length);
  const over = [...CATEGORIES].filter((c) => c.actual > c.budget).sort((a, b) => (b.actual - b.budget) - (a.actual - a.budget));
  const under = [...CATEGORIES].filter((c) => c.actual < c.budget).sort((a, b) => (a.actual - a.budget) - (b.actual - b.budget));
  const overTotal = over.reduce((s, c) => s + (c.actual - c.budget), 0);
  const underTotal = under.reduce((s, c) => s + (c.budget - c.actual), 0);
  const hi = TREND.reduce((a, b) => (b.spent > a.spent ? b : a));
  const lo = TREND.reduce((a, b) => (b.spent < a.spent ? b : a));
  const nov = TREND[TREND.length - 1];
  root.innerHTML = `
  <div class="page-head">
    <p class="kicker">November vs October · six-month trend</p>
    <h1>The month, measured</h1>
    <p>November against October, and the last six months of living costs. <b>Every figure on this page adds up</b> — income minus living costs minus savings and debt equals what was left.</p>
  </div>
  <div class="grid3" style="grid-template-columns: 1fr 1fr;">
    <div class="card">
      <h2>November vs October</h2>
      <table>
        <thead><tr><th></th><th class="num">Nov 2026</th><th class="num">Oct 2026</th><th class="num">Change</th></tr></thead>
        <tbody>
          <tr><td>Total monthly inflows</td><td class="num">${fmt(totalIn)}</td><td class="num">${fmt(OCTOBER.income)}</td><td class="num ${totalIn - OCTOBER.income >= 0 ? "pos" : "neg"}">${fmtSigned(totalIn - OCTOBER.income)}</td></tr>
          <tr><td>Living costs (Needs + Wants)</td><td class="num">${fmt(spent)}</td><td class="num">${fmt(OCTOBER.spent)}</td><td class="num neg">${fmtSigned(spent - OCTOBER.spent)}</td></tr>
          <tr><td>Saved + debt paid</td><td class="num">${fmt(savedDebt)}</td><td class="num">${fmt(OCTOBER.savedAndDebt)}</td><td class="num">${fmtSigned(savedDebt - OCTOBER.savedAndDebt)}</td></tr>
          <tr><td>Left after actual allocations</td><td class="num">${fmt(left)}</td><td class="num">${fmt(OCTOBER.left)}</td><td class="num neg">${fmtSigned(left - OCTOBER.left)}</td></tr>
        </tbody>
      </table>
      <p class="mini">Check: ${fmt(totalIn)} − ${fmt(spent)} − ${fmt(savedDebt)} = ${fmt(left)}. October: ${fmt(OCTOBER.income)} − ${fmt(OCTOBER.spent)} − ${fmt(OCTOBER.savedAndDebt)} = ${fmt(OCTOBER.left)}.</p>
      <h3>Where the money came from</h3>
      <p class="legend">Gross pay ${fmt(gross)} (Daniel ${fmt(INCOME.danielGross)} + Maria ${fmt(INCOME.mariaGross)}) − tax ${fmt(INCOME.tax)} − health ${fmt(INCOME.healthPremium)} − 401(k) ${fmt(INCOME.retirement401k)} = take-home ${fmt(takeHome)}. Other income: bank interest ${fmt(INCOME.otherInterest)} + cashback ${fmt(INCOME.otherCashback)} = ${fmt(INCOME.otherInterest + INCOME.otherCashback)}. Total inflows ${fmt(totalIn)}.</p>
    </div>
    <div class="card">
      <h2>Six months of living costs</h2>
      ${trendBarChart(TREND)}
      <p class="mini">Average ${fmt(trendAvg)} a month · highest ${hi.month} ${fmt(hi.spent)} · lowest ${lo.month} ${fmt(lo.spent)} · November ${fmt(nov.spent)} sits ${fmt(nov.spent - trendAvg)} above the average.</p>
      <h3>Biggest over budget</h3>
      <ul class="tight">
        ${over.slice(0, 3).map((c) => `<li><span>${c.name}</span><span class="amt" style="color:#b4432f">${fmtSigned(c.actual - c.budget)} over</span></li>`).join("")}
      </ul>
      <h3>Biggest under budget</h3>
      <ul class="tight">
        ${under.slice(0, 3).map((c) => `<li><span>${c.name}</span><span class="amt" style="color:#14532d">${fmt(-(c.actual - c.budget))} under</span></li>`).join("")}
      </ul>
      <p class="mini">Over ${fmt(overTotal)} in total, under ${fmt(underTotal)} — net ${fmtSigned(overTotal - underTotal)} over the plan. ${over[0].name} (+${fmt(over[0].actual - over[0].budget).slice(1)}) ran furthest over; ${under[0].name} (${fmt(under[0].budget - under[0].actual)} under) furthest under.</p>
    </div>
  </div>`;
}

const fmt = (n) => "$" + n.toLocaleString("en-US");
const fmtSigned = (n) => (n > 0 ? "+$" : n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US");

function trendBarChart(trend) {
  const w = 520;
  const h = 190;
  const base = 4800;
  const top = 5500;
  const bw = 56;
  const gap = (w - trend.length * bw) / (trend.length + 1);
  const bars = trend.map((m, i) => {
    const bh = ((m.spent - base) / (top - base)) * (h - 48);
    const x = gap + i * (bw + gap);
    const y = h - 30 - bh;
    const last = i === trend.length - 1;
    return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${bw}" height="${bh.toFixed(0)}" rx="4" fill="${last ? "#c08a2b" : "#1b4332"}"/><text x="${(x + bw / 2).toFixed(0)}" y="${(y - 6).toFixed(0)}" text-anchor="middle" font-size="12" font-weight="700" fill="#22301f">$${m.spent.toLocaleString("en-US")}</text><text x="${(x + bw / 2).toFixed(0)}" y="${h - 12}" text-anchor="middle" font-size="12" fill="#5d6b58">${m.month}</text>`;
  }).join("");
  return `<svg width="100%" viewBox="0 0 ${w} ${h}" role="img" aria-label="Monthly living costs, June to November 2026">${bars}</svg>`;
}
