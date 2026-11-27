// Table for Four — the Rivera Family's November 2026 budget, every figure in one file.
// All amounts are whole US dollars. Every page of the site reads these numbers and
// computes its totals from them, so no figure is typed twice in two places.
export const HOUSEHOLD = {
  name: "The Rivera Family",
  members: "Daniel (38, software engineer) · Maria (36, freelance designer) · Sofia (9) · Leo (6)",
  month: "November 2026",
  checked: "28 November 2026",
};

export const INCOME = {
  danielGross: 7200,
  mariaGross: 1800,
  tax: 1240,
  healthPremium: 285,
  retirement401k: 360,
  otherInterest: 35,
  otherCashback: 150,
};

export const CATEGORIES = [
  { name: "Rent", group: "Needs", budget: 1850, actual: 1850, note: "Auto-pay, due Dec 1" },
  { name: "Groceries", group: "Needs", budget: 720, actual: 762, note: "7 trips, see Transactions" },
  { name: "Utilities", group: "Needs", budget: 288, actual: 291, note: "Electric, water, internet" },
  { name: "Phone", group: "Needs", budget: 110, actual: 110, note: "2 lines, auto-pay" },
  { name: "Transport", group: "Needs", budget: 737, actual: 748, note: "Car, insurance, fuel" },
  { name: "Health", group: "Needs", budget: 95, actual: 118, note: "Pharmacy + clinic copay" },
  { name: "Dining Out", group: "Wants", budget: 380, actual: 445, note: "Biggest over-budget category" },
  { name: "Streaming & Subs", group: "Wants", budget: 48, actual: 48, note: "Auto-pay, due Dec 3" },
  { name: "Entertainment", group: "Wants", budget: 160, actual: 132, note: "Movie, bowling, concert" },
  { name: "Clothing", group: "Wants", budget: 180, actual: 96, note: "Biggest under-budget category" },
  { name: "Kids' Activities", group: "Wants", budget: 220, actual: 235, note: "Soccer, school, birthday" },
  { name: "Personal Care", group: "Wants", budget: 110, actual: 87, note: "Haircut + salon" },
  { name: "Coffee & Treats", group: "Wants", budget: 90, actual: 104, note: "5 coffee stops" },
  { name: "Gifts & Giving", group: "Wants", budget: 140, actual: 122, note: "Grandma's gift + charity" },
  { name: "Home Supplies", group: "Wants", budget: 120, actual: 133, note: "Home Depot + Amazon" },
  { name: "Emergency Fund", group: "Savings", budget: 400, actual: 400, note: "Auto-transfer" },
  { name: "Vacation Fund", group: "Savings", budget: 150, actual: 150, note: "Bali 2027" },
  { name: "College Fund", group: "Savings", budget: 200, actual: 200, note: "Sofia + Leo" },
  { name: "New Car Fund", group: "Savings", budget: 150, actual: 150, note: "Auto-transfer" },
  { name: "Credit Card Payoff", group: "Debt", budget: 500, actual: 500, note: "Extra payment, auto-pay" },
];

export const UTILITY_SPLIT = {
  budget: { electric: 145, water: 68, internet: 75 },
  actual: { electric: 148, water: 68, internet: 75 },
};

export const TRANSPORT_SPLIT = {
  budget: { carPayment: 385, carInsurance: 142, fuel: 210 },
  actual: { carPayment: 385, carInsurance: 142, fuel: 221 },
};

export const TRANSACTIONS = [
  { day: 1, merchant: "Olive Garden", category: "Dining Out", amount: 64 },
  { day: 2, merchant: "Walmart", category: "Groceries", amount: 142 },
  { day: 3, merchant: "Shell", category: "Transport", amount: 58, detail: "Fuel" },
  { day: 3, merchant: "Starbucks", category: "Coffee & Treats", amount: 18 },
  { day: 4, merchant: "Soccer fees", category: "Kids' Activities", amount: 120 },
  { day: 5, merchant: "CVS Pharmacy", category: "Health", amount: 45 },
  { day: 6, merchant: "Kroger", category: "Groceries", amount: 96 },
  { day: 6, merchant: "Home Depot", category: "Home Supplies", amount: 61 },
  { day: 7, merchant: "Chipotle", category: "Dining Out", amount: 52 },
  { day: 7, merchant: "Dunkin'", category: "Coffee & Treats", amount: 22 },
  { day: 8, merchant: "Movie night", category: "Entertainment", amount: 42 },
  { day: 9, merchant: "BP", category: "Transport", amount: 64, detail: "Fuel" },
  { day: 9, merchant: "Gift for grandma", category: "Gifts & Giving", amount: 72 },
  { day: 10, merchant: "Costco", category: "Groceries", amount: 128 },
  { day: 10, merchant: "Haircut", category: "Personal Care", amount: 42 },
  { day: 11, merchant: "Old Navy", category: "Clothing", amount: 58 },
  { day: 12, merchant: "Sushi Bar", category: "Dining Out", amount: 78 },
  { day: 13, merchant: "School supplies", category: "Kids' Activities", amount: 65 },
  { day: 13, merchant: "Starbucks", category: "Coffee & Treats", amount: 16 },
  { day: 14, merchant: "Walmart", category: "Groceries", amount: 87 },
  { day: 14, merchant: "Bowling", category: "Entertainment", amount: 38 },
  { day: 15, merchant: "Pizza Night", category: "Dining Out", amount: 45 },
  { day: 16, merchant: "Shell", category: "Transport", amount: 49, detail: "Fuel" },
  { day: 17, merchant: "Salon", category: "Personal Care", amount: 45 },
  { day: 18, merchant: "Kroger", category: "Groceries", amount: 154 },
  { day: 19, merchant: "Clinic copay", category: "Health", amount: 73 },
  { day: 19, merchant: "Coffee shop", category: "Coffee & Treats", amount: 24 },
  { day: 20, merchant: "Steakhouse", category: "Dining Out", amount: 89 },
  { day: 20, merchant: "Amazon", category: "Home Supplies", amount: 72 },
  { day: 21, merchant: "Concert ticket", category: "Entertainment", amount: 52 },
  { day: 22, merchant: "Target", category: "Groceries", amount: 68 },
  { day: 22, merchant: "Charity donation", category: "Gifts & Giving", amount: 50 },
  { day: 23, merchant: "Café", category: "Dining Out", amount: 57 },
  { day: 24, merchant: "Chevron", category: "Transport", amount: 50, detail: "Fuel" },
  { day: 25, merchant: "Gap Kids", category: "Clothing", amount: 38 },
  { day: 25, merchant: "Starbucks", category: "Coffee & Treats", amount: 24 },
  { day: 26, merchant: "Walmart", category: "Groceries", amount: 87 },
  { day: 26, merchant: "Birthday gift", category: "Kids' Activities", amount: 50 },
  { day: 27, merchant: "Takeout Thai", category: "Dining Out", amount: 60 },
];

export const BILLS = [
  { name: "Rent", amount: 1850, due: "Dec 1", status: "Scheduled", note: "Auto-pay" },
  { name: "Streaming & Subs", amount: 48, due: "Dec 3", status: "Auto-pay", note: "Auto-pay" },
  { name: "Car payment", amount: 385, due: "Dec 5", status: "Scheduled", note: "Auto-pay" },
  { name: "Car insurance", amount: 142, due: "Dec 8", status: "Scheduled", note: "Auto-pay" },
  { name: "Credit card payoff", amount: 500, due: "Dec 10", status: "Scheduled", note: "Extra payment" },
  { name: "Electric", amount: 148, due: "Dec 12", status: "Pending", note: "Actual Nov was $148" },
  { name: "Water", amount: 68, due: "Dec 15", status: "Pending", note: "" },
  { name: "Internet", amount: 75, due: "Dec 18", status: "Pending", note: "" },
  { name: "Phone", amount: 110, due: "Dec 20", status: "Pending", note: "2 lines" },
];

export const GOALS = [
  { name: "Emergency fund", target: 10000, saved: 6400, monthly: 400, monthsLeft: 9, doneBy: "Aug 2027", note: "$400 a month, auto-transfer" },
  { name: "Vacation — Bali 2027", target: 2400, saved: 1150, monthly: 150, monthsLeft: 9, doneBy: "Aug 2027", note: "$150 a month" },
  { name: "College fund", target: 5000, saved: 2300, monthly: 200, monthsLeft: 14, doneBy: "Jan 2028", note: "Sofia + Leo, $200 a month" },
  { name: "New car", target: 8000, saved: 1750, monthly: 150, monthsLeft: 42, doneBy: "May 2030", note: "$150 a month" },
  { name: "Credit card payoff", balance: 1900, startedFrom: 2400, monthly: 500, paymentsLeft: 4, doneBy: "Mar 2027", note: "Debt-free March 2027, then $500 a month rolls into the emergency fund" },
];

export const OCTOBER = {
  income: 7240,
  spent: 5096,
  savedAndDebt: 1400,
  left: 744,
};

export const TREND = [
  { month: "Jun", spent: 5180 },
  { month: "Jul", spent: 5342 },
  { month: "Aug", spent: 5098 },
  { month: "Sep", spent: 5410 },
  { month: "Oct", spent: 5096 },
  { month: "Nov", spent: 5281 },
];
