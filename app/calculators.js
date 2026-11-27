import { INCOME, CATEGORIES, GOALS } from "./data.js";

export function calcFiftyThirtyTwenty(income) {
  const needs = CATEGORIES.filter((c) => c.group === "Needs").reduce((s, c) => s + c.actual, 0);
  const wants = CATEGORIES.filter((c) => c.group === "Wants").reduce((s, c) => s + c.actual, 0);
  const saveDebt = CATEGORIES.filter((c) => c.group === "Savings" || c.group === "Debt").reduce((s, c) => s + c.actual, 0);
  return {
    needsTarget: Math.round(income * 0.5),
    wantsTarget: Math.round(income * 0.3),
    saveTarget: Math.round(income * 0.2),
    needs,
    wants,
    saveDebt,
    left: income - needs - wants - saveDebt,
  };
}

export function calcSavingsRate(monthlySaving, retirement401k, totalInflows, takeHome) {
  return {
    withRetirement: (((monthlySaving + retirement401k) / totalInflows) * 100).toFixed(1),
    withoutRetirement: ((monthlySaving / totalInflows) * 100).toFixed(1),
    ofTakeHome: ((monthlySaving / takeHome) * 100).toFixed(1),
  };
}

export function calcDebtFreeDate(balance, monthlyPayment) {
  const payments = Math.ceil(balance / monthlyPayment);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthIndex = 10 + payments;
  const year = 2026 + Math.floor(monthIndex / 12);
  const month = names[monthIndex % 12];
  return { payments, label: `${month} ${year}` };
}

export function renderCalculators(root) {
  const gross = INCOME.danielGross + INCOME.mariaGross;
  const takeHome = gross - INCOME.tax - INCOME.healthPremium - INCOME.retirement401k;
  const totalIn = takeHome + INCOME.otherInterest + INCOME.otherCashback;
  const card = GOALS.find((g) => g.balance !== undefined);
  root.innerHTML = `
  <div class="page-head">
    <p class="kicker">Three calculators · all computed live</p>
    <h1>Check the month yourself</h1>
    <p>Every calculator below starts from the Rivera Family's real November figures — change any input and the answers move. Nothing here is a hard-coded result.</p>
  </div>
  <div class="calc" id="calc-503020">
    <h2>50/30/20 — needs, wants, saving</h2>
    <p>The rule says half your income for needs, 30% for wants, 20% for saving and debt. See how November measures up — then try your own income.</p>
    <div class="field"><label for="in-503020">Monthly inflows ($)</label><input type="number" id="in-503020" value="${totalIn}" min="0" step="50"></div>
    <div id="out-503020"></div>
  </div>
  <div class="calc" id="calc-saving">
    <h2>Savings rate — three honest answers</h2>
    <p>One number, three bases. The headline rate counts the 401(k); the others say what it is without it.</p>
    <div class="field"><label for="in-save">Saved a month ($)</label><input type="number" id="in-save" value="900" min="0" step="10"></div>
    <div class="field"><label for="in-401k">401(k) a month ($)</label><input type="number" id="in-401k" value="${INCOME.retirement401k}" min="0" step="10"></div>
    <div class="field"><label for="in-inflows">Total inflows ($)</label><input type="number" id="in-inflows" value="${totalIn}" min="0" step="50"></div>
    <div class="field"><label for="in-takehome">Take-home pay ($)</label><input type="number" id="in-takehome" value="${takeHome}" min="0" step="50"></div>
    <div id="out-saving"></div>
  </div>
  <div class="calc" id="calc-debt">
    <h2>Debt-free date — the credit card</h2>
    <p>The card stands at ${fmt(card.balance)} after ${fmt(card.startedFrom - card.balance)} paid off. Change the balance or the payment and watch the date move.</p>
    <div class="field"><label for="in-balance">Card balance ($)</label><input type="number" id="in-balance" value="${card.balance}" min="0" step="50"></div>
    <div class="field"><label for="in-payment">Payment a month ($)</label><input type="number" id="in-payment" value="${card.monthly}" min="1" step="25"></div>
    <div id="out-debt"></div>
  </div>`;
  const num = (id) => Math.max(0, Number(document.getElementById(id).value) || 0);
  function draw503020() {
    const income = num("in-503020");
    const r = calcFiftyThirtyTwenty(income);
    document.getElementById("out-503020").innerHTML = `
      <div class="splitbar"><span class="needs" style="width:${income ? (r.needs / income) * 100 : 0}%">Needs ${income ? ((r.needs / income) * 100).toFixed(1) : "0"}%</span><span class="wants" style="width:${income ? (r.wants / income) * 100 : 0}%">Wants ${income ? ((r.wants / income) * 100).toFixed(1) : "0"}%</span><span class="save" style="width:${income ? (r.saveDebt / income) * 100 : 0}%">Save+Debt ${income ? ((r.saveDebt / income) * 100).toFixed(1) : "0"}%</span><span class="left" style="width:${income ? (r.left / income) * 100 : 0}%">Left ${income ? ((r.left / income) * 100).toFixed(1) : "0"}%</span></div>
      <p class="legend">Needs ${fmt(r.needs)} vs target ${fmt(r.needsTarget)} (${fmtSigned(r.needs - r.needsTarget)}). Wants ${fmt(r.wants)} vs target ${fmt(r.wantsTarget)} (${fmtSigned(r.wants - r.wantsTarget)}). Saving + debt ${fmt(r.saveDebt)} vs target ${fmt(r.saveTarget)} (${fmtSigned(r.saveDebt - r.saveTarget)}). Unallocated: ${fmt(r.left)}.</p>`;
  }
  function drawSaving() {
    const r = calcSavingsRate(num("in-save"), num("in-401k"), num("in-inflows"), num("in-takehome"));
    document.getElementById("out-saving").innerHTML = `
      <div class="answer">Savings including 401(k): ${r.withRetirement}% <small>of total monthly inflows</small></div>
      <p class="legend">${r.withoutRetirement}% of total monthly inflows without the 401(k) · ${r.ofTakeHome}% of take-home pay. The 15% rule of thumb counts retirement saving, so the first number is the one to compare.</p>`;
  }
  function drawDebt() {
    const r = calcDebtFreeDate(num("in-balance"), Math.max(1, num("in-payment")));
    document.getElementById("out-debt").innerHTML = `
      <div class="answer">Debt-free ${r.label} <small>· ${r.payments} payment${r.payments === 1 ? "" : "s"}</small></div>
      <p class="legend">At the Rivera's ${fmt(card.monthly)} a month, the ${fmt(card.balance)} balance clears in ${calcDebtFreeDate(card.balance, card.monthly).payments} payments — ${calcDebtFreeDate(card.balance, card.monthly).label}.</p>`;
  }
  ["in-503020"].forEach((id) => document.getElementById(id).addEventListener("input", draw503020));
  ["in-save", "in-401k", "in-inflows", "in-takehome"].forEach((id) => document.getElementById(id).addEventListener("input", drawSaving));
  ["in-balance", "in-payment"].forEach((id) => document.getElementById(id).addEventListener("input", drawDebt));
  draw503020();
  drawSaving();
  drawDebt();
}

const fmt = (n) => "$" + n.toLocaleString("en-US");
const fmtSigned = (n) => (n > 0 ? "+$" : n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US");
