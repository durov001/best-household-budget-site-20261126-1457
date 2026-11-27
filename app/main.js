import { renderDashboard } from "./dashboard.js";
import { renderBudget } from "./budget.js";
import { renderTransactions } from "./transactions.js";
import { renderBills } from "./bills.js";
import { renderGoals } from "./goals.js";
import { renderMonthComparison } from "./reports.js";
import { renderCalculators } from "./calculators.js";

function renderCurrentRoute() {
  const route = (location.hash || "#/").replace(/^#\/?/, "").split("/")[0];
  const pages = {
    "": renderDashboard,
    budget: renderBudget,
    transactions: renderTransactions,
    bills: renderBills,
    goals: renderGoals,
    reports: renderMonthComparison,
    calculators: renderCalculators,
  };
  const render = pages[route] || renderDashboard;
  document.querySelectorAll("#main-nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === (pages[route] ? route : ""));
  });
  render(document.getElementById("app"));
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", renderCurrentRoute);
renderCurrentRoute();
