# Table for Four

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/durov001/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/durov001/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

**The household budget, on one table.** A working budget site for one family of four — the Riveras — for November 2026: 20 categories, 39 transactions, 9 upcoming bills, 5 goals, a November-vs-October report, a six-month trend, and three calculators. Every figure on every page is computed from the same data file, and every figure adds up — see Reports.

## What it shows

- **Dashboard** (`#/`) — total monthly inflows $7,300, living costs (Needs + Wants) $5,281, left after actual allocations $619, savings including 401(k) 17.3% of total monthly inflows, the five biggest categories, the five most recent transactions, the November-vs-October change, a six-month spending sparkline, the next bills, and the two biggest goals.
- **Budget** (`#/budget`) — all 20 categories grouped into Needs / Wants / Savings / Debt, budget vs actual vs left, over-budget rows highlighted, group subtotals, and a 50/30/20 summary bar.
- **Transactions** (`#/transactions`) — all 39 November transactions, filterable by category, with per-category sums that match the category actuals, plus the auto-pay reconciliation.
- **Bills** (`#/bills`) — the 9 December bills ($3,326 total) with due dates and status, filterable by status, with a goals-at-a-glance strip.
- **Goals** (`#/goals`) — 5 goals with progress bars, months to target, and the credit-card payoff ending in debt-free March 2027.
- **Reports** (`#/reports`) — November vs October, the six-month spending trend as an inline SVG chart, and the biggest over/under categories.
- **Calculators** (`#/calculators`) — 50/30/20, savings rate, and debt-free date, all computed live from the data; change the inputs and the answers move.

## Data

One fictional household, one consistent month. Daniel (software engineer, $7,200 gross) and Maria (freelance designer, $1,800 gross) earn $9,000 gross; after $1,240 tax, $285 health premiums, and a $360 401(k) contribution their take-home pay is $7,115; with $185 of other income (bank interest $35, cashback $150) total monthly inflows are $7,300. The 20 categories plan $6,648 and actually spend $6,681 — $33 over plan. Every transaction belongs to exactly one category, and each category's transactions add up to its actual. The 9 December bills total $3,326. All figures are checked by `work/verify-data.mjs` (not part of the entry).

## Running it

No build step, no framework, no network at runtime. Serve `app/` with any static server and open `app/index.html`:

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080 — hash routes work from the same files.

## Structure

```
app/
  index.html        — shell, navigation, footer
  styles.css        — one palette: deep table green, cream paper, brass
  data.js           — every figure: income, 20 categories, 39 transactions,
                      9 bills, 5 goals, October, six-month trend
  main.js           — hash router: #/ #/budget #/transactions #/bills
                      #/goals #/reports #/calculators
  dashboard.js      — the dashboard page
  budget.js         — the budget page
  transactions.js   — the transactions page + category filter
  bills.js          — the bills page + status filter + goals strip
  goals.js          — the goals page
  reports.js        — the reports page
  calculators.js    — the three calculators
main.ts             — copies app/ + screenshots/ to /output, writes dossier.json
vendor/makefun-frontend.ts — the kit's copy, unchanged
```

## License

MIT — see LICENSE.
