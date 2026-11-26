// HearthLedger — the Marlowe household ledger.
// One source of truth: every figure on every page is computed from LEDGER below.
// Demo month: November 2026. Currency: US dollars.

const HOUSEHOLD = {
  name: 'The Marlowe Household',
  members: 'Maya & Daniel Marlowe, with Lily (9) and Noah (7)',
  month: 'November 2026',
  monthLabel: 'Nov 2026',
  today: '26 Nov 2026',
  currency: 'USD',
};

const CATEGORIES = [
  { id: 'housing', label: 'Housing', budget: 2200, color: '#1d5c4d', note: 'Rent, home upkeep' },
  { id: 'groceries', label: 'Groceries', budget: 850, color: '#2e7d5b', note: 'Weekly shop & markets' },
  { id: 'utilities', label: 'Utilities', budget: 320, color: '#3f8f6b', note: 'Power, water, internet, gas' },
  { id: 'transport', label: 'Transport', budget: 450, color: '#c98a2b', note: 'Fuel, transit, parking' },
  { id: 'dining', label: 'Dining out', budget: 300, color: '#d97b4f', note: 'Restaurants & takeout' },
  { id: 'kids', label: 'Kids & school', budget: 400, color: '#7a6fc0', note: 'Lunches, lessons, activities' },
  { id: 'health', label: 'Health', budget: 250, color: '#4f8fb0', note: 'Pharmacy, dentist, gym' },
  { id: 'entertainment', label: 'Entertainment', budget: 200, color: '#b0587a', note: 'Movies, games, outings' },
  { id: 'clothing', label: 'Clothing', budget: 150, color: '#8a7a5c', note: 'Clothes & shoes' },
];

// Every transaction of November 2026. type: 'income' | 'expense'.
// Category totals, monthly totals and the remaining balance are all derived
// from this array at runtime — nothing is typed twice.
const LEDGER = [
  // ---- income ----
  { id: 't01', date: '2026-11-01', desc: 'Paycheck — Maya (nursing, St. Clare Hospital)', cat: null, type: 'income', amount: 4850.00 },
  { id: 't02', date: '2026-11-01', desc: 'Paycheck — Daniel (teacher, Riverside High)', cat: null, type: 'income', amount: 3900.00 },
  { id: 't03', date: '2026-11-14', desc: 'Freelance design — Daniel (logo for local bakery)', cat: null, type: 'income', amount: 420.00 },
  // ---- housing ----
  { id: 't04', date: '2026-11-01', desc: 'Monthly rent', cat: 'housing', type: 'expense', amount: 2200.00 },
  // ---- groceries ----
  { id: 't05', date: '2026-11-02', desc: 'GreenMart — weekly shop', cat: 'groceries', type: 'expense', amount: 148.20 },
  { id: 't06', date: '2026-11-06', desc: 'GreenMart — weekly shop', cat: 'groceries', type: 'expense', amount: 132.75 },
  { id: 't07', date: '2026-11-09', desc: 'Corner Market — top-up shop', cat: 'groceries', type: 'expense', amount: 64.30 },
  { id: 't08', date: '2026-11-13', desc: 'GreenMart — weekly shop', cat: 'groceries', type: 'expense', amount: 141.60 },
  { id: 't09', date: '2026-11-16', desc: 'Saturday farmers market', cat: 'groceries', type: 'expense', amount: 48.90 },
  { id: 't10', date: '2026-11-20', desc: 'GreenMart — weekly shop', cat: 'groceries', type: 'expense', amount: 152.45 },
  { id: 't11', date: '2026-11-24', desc: 'Corner Market — top-up shop', cat: 'groceries', type: 'expense', amount: 94.20 },
  // ---- utilities ----
  { id: 't12', date: '2026-11-03', desc: 'City Power — electricity', cat: 'utilities', type: 'expense', amount: 128.40 },
  { id: 't13', date: '2026-11-10', desc: 'City Water — water bill', cat: 'utilities', type: 'expense', amount: 58.75 },
  { id: 't14', date: '2026-11-15', desc: 'NorthNet — home internet', cat: 'utilities', type: 'expense', amount: 79.00 },
  { id: 't15', date: '2026-11-21', desc: 'City Gas — heating', cat: 'utilities', type: 'expense', amount: 30.00 },
  // ---- transport ----
  { id: 't16', date: '2026-11-04', desc: 'Fuel — Shell station', cat: 'transport', type: 'expense', amount: 52.30 },
  { id: 't17', date: '2026-11-07', desc: 'Metro monthly transit pass', cat: 'transport', type: 'expense', amount: 68.00 },
  { id: 't18', date: '2026-11-11', desc: 'Fuel — BP station', cat: 'transport', type: 'expense', amount: 48.90 },
  { id: 't19', date: '2026-11-18', desc: 'Fuel + car wash', cat: 'transport', type: 'expense', amount: 61.40 },
  { id: 't20', date: '2026-11-22', desc: 'Rideshare — airport run', cat: 'transport', type: 'expense', amount: 24.50 },
  { id: 't21', date: '2026-11-25', desc: 'Fuel — Shell station', cat: 'transport', type: 'expense', amount: 58.50 },
  { id: 't22', date: '2026-11-26', desc: 'Downtown parking', cat: 'transport', type: 'expense', amount: 75.00 },
  // ---- dining out ----
  { id: 't23', date: '2026-11-05', desc: 'Pizza night — family', cat: 'dining', type: 'expense', amount: 38.50 },
  { id: 't24', date: '2026-11-08', desc: 'Lunch — Maya & Daniel', cat: 'dining', type: 'expense', amount: 27.25 },
  { id: 't25', date: '2026-11-12', desc: 'Takeout Thai', cat: 'dining', type: 'expense', amount: 42.00 },
  { id: 't26', date: '2026-11-19', desc: 'Coffee & pastries', cat: 'dining', type: 'expense', amount: 18.75 },
  { id: 't27', date: '2026-11-23', desc: 'Family dinner out', cat: 'dining', type: 'expense', amount: 88.25 },
  // ---- kids & school ----
  { id: 't28', date: '2026-11-03', desc: 'School lunch top-up — Lily & Noah', cat: 'kids', type: 'expense', amount: 45.00 },
  { id: 't29', date: '2026-11-07', desc: 'Art supplies — Lily', cat: 'kids', type: 'expense', amount: 32.40 },
  { id: 't30', date: '2026-11-14', desc: 'Soccer fees — Noah (winter term)', cat: 'kids', type: 'expense', amount: 120.00 },
  { id: 't31', date: '2026-11-17', desc: 'Books & stationery', cat: 'kids', type: 'expense', amount: 58.80 },
  { id: 't32', date: '2026-11-21', desc: 'Field trip — Lily', cat: 'kids', type: 'expense', amount: 40.00 },
  { id: 't33', date: '2026-11-25', desc: 'Piano lesson — Lily', cat: 'kids', type: 'expense', amount: 60.00 },
  // ---- health ----
  { id: 't34', date: '2026-11-02', desc: 'Pharmacy — prescriptions', cat: 'health', type: 'expense', amount: 42.50 },
  { id: 't35', date: '2026-11-09', desc: 'Dentist copay — Daniel', cat: 'health', type: 'expense', amount: 85.00 },
  { id: 't36', date: '2026-11-18', desc: 'Vitamins & first aid', cat: 'health', type: 'expense', amount: 22.50 },
  { id: 't37', date: '2026-11-24', desc: 'Gym membership — family', cat: 'health', type: 'expense', amount: 30.00 },
  // ---- entertainment ----
  { id: 't38', date: '2026-11-06', desc: 'Movie night — cinema', cat: 'entertainment', type: 'expense', amount: 34.00 },
  { id: 't39', date: '2026-11-10', desc: 'StreamBox — monthly movies', cat: 'entertainment', type: 'expense', amount: 15.99 },
  { id: 't40', date: '2026-11-15', desc: 'Board game — family night', cat: 'entertainment', type: 'expense', amount: 28.50 },
  { id: 't41', date: '2026-11-22', desc: 'Concert tickets — school band', cat: 'entertainment', type: 'expense', amount: 68.01 },
  // ---- clothing ----
  { id: 't42', date: '2026-11-08', desc: "Kids' winter jackets", cat: 'clothing', type: 'expense', amount: 64.99 },
  { id: 't43', date: '2026-11-19', desc: 'Work shoes — Daniel', cat: 'clothing', type: 'expense', amount: 25.00 },
];

// Recurring monthly bills. Each maps to a ledger transaction once paid.
const BILLS = [
  { id: 'b01', name: 'Rent', payee: 'Maple Court Properties', amount: 2200.00, dueDay: 1, status: 'paid', paidDate: '2026-11-01', cat: 'housing' },
  { id: 'b02', name: 'Gym membership', payee: 'Riverside Fitness', amount: 30.00, dueDay: 5, status: 'paid', paidDate: '2026-11-24', cat: 'health' },
  { id: 'b03', name: 'Streaming — movies', payee: 'StreamBox', amount: 15.99, dueDay: 8, status: 'paid', paidDate: '2026-11-10', cat: 'entertainment' },
  { id: 'b04', name: 'Electricity', payee: 'City Power', amount: 128.40, dueDay: 12, status: 'paid', paidDate: '2026-11-03', cat: 'utilities' },
  { id: 'b05', name: 'Home internet', payee: 'NorthNet', amount: 79.00, dueDay: 15, status: 'paid', paidDate: '2026-11-15', cat: 'utilities' },
  { id: 'b06', name: 'Water', payee: 'City Water', amount: 58.75, dueDay: 18, status: 'paid', paidDate: '2026-11-10', cat: 'utilities' },
  { id: 'b07', name: 'Phone plan — family', payee: 'BlueMobile', amount: 110.00, dueDay: 20, status: 'paid', paidDate: '2026-11-20', cat: 'utilities' },
  { id: 'b08', name: 'Car insurance', payee: 'SafeDrive Mutual', amount: 132.00, dueDay: 25, status: 'paid', paidDate: '2026-11-25', cat: 'transport' },
  { id: 'b09', name: 'Gas — heating', payee: 'City Gas', amount: 30.00, dueDay: 27, status: 'due-soon', paidDate: null, cat: 'utilities' },
  { id: 'b10', name: 'Credit card minimum', payee: 'First National Card', amount: 85.00, dueDay: 28, status: 'upcoming', paidDate: null, cat: 'housing' },
];

// Savings goals with a fixed monthly auto-transfer each.
const GOALS = [
  { id: 'g01', name: 'Emergency fund', detail: 'Six months of essentials, kept in a separate savings account', target: 12000, saved: 8450, monthly: 800 },
  { id: 'g02', name: 'Family holiday — Bali', detail: 'Flights and a week by the sea next summer', target: 3000, saved: 1875, monthly: 300 },
  { id: 'g03', name: 'New car — down payment', detail: 'Replace the 2014 hatchback before next winter', target: 8000, saved: 3200, monthly: 400 },
  { id: 'g04', name: "Kids' college fund", detail: 'A little each month for Lily and Noah', target: 25000, saved: 6100, monthly: 500 },
];

// Six-month trend, income vs spending (June–November 2026).
const TREND = [
  { month: 'Jun', income: 8950, spent: 4780 },
  { month: 'Jul', income: 9170, spent: 5120 },
  { month: 'Aug', income: 9170, spent: 4890 },
  { month: 'Sep', income: 9050, spent: 5010 },
  { month: 'Oct', income: 9170, spent: 4720 },
  { month: 'Nov', income: 9170, spent: 4654.59 },
];

// ---- derived figures: computed once from LEDGER, used by every page ----
function sumWhere(list, pred) {
  return list.reduce((s, x) => (pred(x) ? s + x.amount : s), 0);
}
function totalIncome() { return sumWhere(LEDGER, (t) => t.type === 'income'); }
function totalSpent() { return sumWhere(LEDGER, (t) => t.type === 'expense'); }
function spentByCategory(catId) { return sumWhere(LEDGER, (t) => t.type === 'expense' && t.cat === catId); }
function totalBudget() { return CATEGORIES.reduce((s, c) => s + c.budget, 0); }
function remaining() { return totalIncome() - totalSpent(); }
function billsTotal() { return BILLS.reduce((s, b) => s + b.amount, 0); }
function billsPaidTotal() { return sumWhere(BILLS, (b) => b.status === 'paid'); }
function billsDueTotal() { return sumWhere(BILLS, (b) => b.status !== 'paid'); }
function goalsMonthlyTotal() { return GOALS.reduce((s, g) => s + g.monthly, 0); }
function goalsSavedTotal() { return GOALS.reduce((s, g) => s + g.saved, 0); }
function goalsTargetTotal() { return GOALS.reduce((s, g) => s + g.target, 0); }
function savingsRate() { return remaining() / totalIncome(); }
function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}
function pct(n) { return Math.round(n * 100) + '%'; }
function shortDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
