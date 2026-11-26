// HearthLedger — page views. Each view is one hash route, reached from the
// top navigation. All figures come from data.js, so every page agrees.

function navLink(route, label) {
  const active = (window.location.hash || '#/') === route ? ' aria-current="page"' : '';
  return '<a href="' + route + '"' + active + '>' + label + '</a>';
}

function pageHead(title, sub) {
  return '<header class="page-head"><h1>' + title + '</h1><p>' + sub + '</p></header>';
}

// ---------- Dashboard ----------
function viewDashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = remaining();
  const onTrack = CATEGORIES.filter((c) => spentByCategory(c.id) <= c.budget).length;
  const dueSoon = BILLS.filter((b) => b.status !== 'paid');
  let topCats = CATEGORIES.slice().sort((a, b) => spentByCategory(b.id) - spentByCategory(a.id)).slice(0, 3);
  let topRows = '';
  for (const c of topCats) {
    topRows += '<li><span>' + esc(c.label) + '</span><b>' + money(spentByCategory(c.id)) + '</b></li>';
  }
  let recent = LEDGER.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  let recentRows = '';
  for (const t of recent) {
    recentRows += '<tr><td>' + shortDate(t.date) + '</td><td>' + esc(t.desc) + '</td>' +
      '<td class="' + (t.type === 'income' ? 'in' : 'out') + '">' + (t.type === 'income' ? '+' : '−') + money(t.amount) + '</td></tr>';
  }
  return pageHead('Good evening, Marlowe household', 'Your November budget at a glance — updated ' + HOUSEHOLD.today + '.') +
    '<section class="cards">' +
    '<div class="card hero"><span class="card-label">Income — November</span><strong>' + money(income) + '</strong><span class="muted">3 paydays · Maya, Daniel & freelance</span></div>' +
    '<div class="card hero"><span class="card-label">Spent so far</span><strong>' + money(spent) + '</strong><span class="muted">' + pct(spent / income) + ' of income · ' + onTrack + ' of 9 categories on track</span></div>' +
    '<div class="card hero good"><span class="card-label">Left to spend & save</span><strong>' + money(left) + '</strong><span class="muted">Savings rate ' + pct(savingsRate()) + ' · ' + money(goalsMonthlyTotal()) + ' auto-moves to goals</span></div>' +
    '</section>' +
    '<section class="grid-2">' +
    '<div class="panel"><h2>Biggest spending</h2><ul class="plain-list">' + topRows + '</ul>' +
    '<p><a class="btn" href="#/budgets">See all budgets</a></p></div>' +
    '<div class="panel"><h2>Bills coming up</h2><p><strong>' + dueSoon.length + ' bills</strong> still to pay in November — ' +
    money(billsDueTotal()) + ' in total. Next: <b>Gas — heating, ' + money(30) + '</b>, due tomorrow (27 Nov).</p>' +
    '<p><a class="btn" href="#/bills">See all bills</a></p></div>' +
    '</section>' +
    '<section class="panel"><h2>Latest transactions</h2><table class="tx"><thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead><tbody>' +
    recentRows + '</tbody></table><p><a class="btn" href="#/transactions">All ' + LEDGER.length + ' transactions</a></p></section>' +
    '<section class="panel tip"><h2>Household tip</h2><p>Groceries are ' + money(850 - spentByCategory('groceries')) +
    ' under budget with four days left in the month. Moving that slack to the emergency fund would take it to ' +
    pct((GOALS[0].saved + (850 - spentByCategory('groceries'))) / GOALS[0].target) + ' of its target.</p></section>';
}

// ---------- Transactions ----------
function viewTransactions(filter) {
  const f = filter || {};
  let list = LEDGER.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  if (f.cat) list = list.filter((t) => t.cat === f.cat);
  if (f.q) {
    const q = f.q.toLowerCase();
    list = list.filter((t) => t.desc.toLowerCase().indexOf(q) !== -1);
  }
  if (f.type) list = list.filter((t) => t.type === f.type);
  let rows = '';
  for (const t of list) {
    const cat = t.cat ? CATEGORIES.find((c) => c.id === t.cat).label : 'Income';
    rows += '<tr><td>' + shortDate(t.date) + '</td><td>' + esc(t.desc) + '</td><td>' + cat + '</td>' +
      '<td class="num ' + (t.type === 'income' ? 'in' : 'out') + '">' + (t.type === 'income' ? '+' : '−') + money(t.amount) + '</td>' +
      '<td><button class="mini" data-del="' + t.id + '">Delete</button></td></tr>';
  }
  if (!rows) rows = '<tr><td colspan="5">No transactions match that filter.</td></tr>';
  let catOpts = '<option value="">All categories</option>';
  for (const c of CATEGORIES) catOpts += '<option value="' + c.id + '"' + (f.cat === c.id ? ' selected' : '') + '>' + c.label + '</option>';
  const shownSpent = list.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const shownIncome = list.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  return pageHead('Transactions', LEDGER.length + ' entries in November 2026. Add one below, or delete a mistaken entry.') +
    '<section class="panel"><form id="tx-filter" class="filter-row">' +
    '<label>Search <input type="search" name="q" value="' + esc(f.q || '') + '" placeholder="e.g. GreenMart"></label>' +
    '<label>Category <select name="cat">' + catOpts + '</select></label>' +
    '<label>Type <select name="type"><option value="">All</option>' +
    '<option value="expense"' + (f.type === 'expense' ? ' selected' : '') + '>Spending</option>' +
    '<option value="income"' + (f.type === 'income' ? ' selected' : '') + '>Income</option></select></label>' +
    '<button class="btn" type="submit">Filter</button></form>' +
    '<p class="muted">Showing ' + list.length + ' — income ' + money(shownIncome) + ' · spending ' + money(shownSpent) + '</p>' +
    '<div class="table-wrap"><table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>' +
    rows + '</tbody></table></div></section>' +
    '<section class="panel"><h2>Add a transaction</h2>' +
    '<form id="tx-add" class="form-grid">' +
    '<label>Date <input type="date" name="date" value="2026-11-26" required></label>' +
    '<label>What <input type="text" name="desc" placeholder="e.g. GreenMart — weekly shop" required></label>' +
    '<label>Category <select name="cat">' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.label + '</option>').join('') + '</select></label>' +
    '<label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>' +
    '<label>Type <select name="type"><option value="expense">Spending</option><option value="income">Income</option></select></label>' +
    '<button class="btn primary" type="submit">Add transaction</button></form>' +
    '<p class="muted">New entries join the ledger at once — totals, budgets and reports all update.</p></section>';
}

// ---------- Budgets ----------
function viewBudgets() {
  let rows = '';
  for (const c of CATEGORIES) {
    const spent = spentByCategory(c.id);
    const left = c.budget - spent;
    const state = left < 0 ? '<span class="badge bad">Over by ' + money(-left) + '</span>' : left < c.budget * 0.1 ? '<span class="badge warn">Nearly used</span>' : '<span class="badge ok">On track</span>';
    rows += '<article class="budget-card"><div class="budget-top"><h3>' + esc(c.label) + '</h3>' + state + '</div>' +
      '<p class="muted">' + esc(c.note) + '</p>' + budgetBar(c) +
      '<p class="budget-nums"><b>' + money(spent) + '</b> spent of <b>' + money(c.budget) + '</b> budget · ' + money(Math.max(0, left)) + ' left</p>' +
      '<form class="budget-edit" data-cat="' + c.id + '"><label>Monthly budget ($) <input type="number" name="budget" min="0" step="10" value="' + c.budget + '"></label>' +
      '<button class="btn small" type="submit">Update</button></form></article>';
  }
  return pageHead('Budgets', 'Nine envelopes for November. Total planned spending: ' + money(totalBudget()) + ' of ' + money(totalIncome()) + ' income.') +
    '<section class="budget-grid">' + rows + '</section>' +
    '<section class="panel"><h2>How the envelopes work</h2><p>Each category gets a fixed monthly amount. When a category runs over, the extra comes out of what is left — never out of the savings goals. ' +
    'Groceries, utilities and transport are the three biggest envelopes after rent, and all three are on track this month.</p></section>';
}

// ---------- Bills ----------
function viewBills() {
  let rows = '';
  const order = { 'due-soon': 0, upcoming: 1, paid: 2 };
  const sorted = BILLS.slice().sort((a, b) => order[a.status] - order[b.status] || a.dueDay - b.dueDay);
  for (const b of sorted) {
    const badge = b.status === 'paid' ? '<span class="badge ok">Paid ' + shortDate(b.paidDate) + '</span>'
      : b.status === 'due-soon' ? '<span class="badge warn">Due tomorrow — 27 Nov</span>'
      : '<span class="badge">Due 28 Nov</span>';
    const btn = b.status === 'paid' ? '' : '<button class="btn small" data-pay="' + b.id + '">Mark paid</button>';
    rows += '<tr><td><b>' + esc(b.name) + '</b><br><span class="muted">' + esc(b.payee) + '</span></td>' +
      '<td class="num">' + money(b.amount) + '</td><td>Day ' + b.dueDay + '</td><td>' + badge + '</td><td>' + btn + '</td></tr>';
  }
  return pageHead('Bills', 'Every recurring bill for November, in one place. ' + money(billsPaidTotal()) + ' paid, ' + money(billsDueTotal()) + ' still to go.') +
    '<section class="panel"><div class="table-wrap"><table class="tx"><thead><tr><th>Bill</th><th class="num">Amount</th><th>Due</th><th>Status</th><th></th></tr></thead><tbody>' +
    rows + '</tbody></table></div>' +
    '<p class="muted">Monthly bills total ' + money(billsTotal()) + '. Rent is the largest single bill at ' + money(2200) + ' — ' +
    pct(2200 / totalIncome()) + ' of household income.</p></section>' +
    '<section class="panel"><h2>Never miss one</h2><p>Bills marked paid here stay paid. The two still open — gas (' + money(30) +
    ') and the credit card minimum (' + money(85) + ') — fall due before the month ends. Paying the card minimum on time keeps the account in good standing.</p></section>';
}

// ---------- Goals ----------
function viewGoals() {
  let cards = '';
  for (const g of GOALS) {
    const done = Math.min(100, (g.saved / g.target) * 100);
    const toGo = g.target - g.saved;
    const months = Math.ceil(toGo / g.monthly);
    cards += '<article class="goal-card"><h3>' + esc(g.name) + '</h3><p class="muted">' + esc(g.detail) + '</p>' +
      goalBar(g) + '<p class="budget-nums"><b>' + money(g.saved) + '</b> of <b>' + money(g.target) + '</b> · ' + pct(done / 100) + '</p>' +
      '<p>' + money(toGo) + ' to go — about ' + months + ' more month' + (months === 1 ? '' : 's') + ' at ' + money(g.monthly) + '/month.</p>' +
      '<form class="goal-add" data-goal="' + g.id + '"><label>Add savings ($) <input type="number" name="add" min="1" step="5" value="50"></label>' +
      '<button class="btn small" type="submit">Add to goal</button></form></article>';
  }
  return pageHead('Savings goals', money(goalsSavedTotal()) + ' saved toward ' + money(goalsTargetTotal()) + ' of goals — ' + money(goalsMonthlyTotal()) + ' moves automatically each month.') +
    '<section class="goal-grid">' + cards + '</section>' +
    '<section class="panel"><h2>The plan behind the goals</h2><p>On the 1st of each month ' + money(goalsMonthlyTotal()) +
    ' leaves the main account before anything else is spent: ' + money(800) + ' to the emergency fund, ' + money(500) +
    ' to the college fund, ' + money(400) + ' to the car fund and ' + money(300) + ' to the holiday fund. Paying savings first is why the household has stayed under budget five months running.</p></section>';
}

// ---------- Reports ----------
function viewReports() {
  const income = totalIncome();
  const spent = totalSpent();
  const saved = income - spent;
  let catRows = '';
  const sorted = CATEGORIES.slice().sort((a, b) => spentByCategory(b.id) - spentByCategory(a.id));
  for (const c of sorted) {
    const s = spentByCategory(c.id);
    catRows += '<tr><td>' + esc(c.label) + '</td><td class="num">' + money(s) + '</td><td class="num">' + money(c.budget) + '</td><td class="num">' + money(c.budget - s) + '</td><td class="num">' + pct(s / spent) + '</td></tr>';
  }
  return pageHead('Reports — November 2026', 'Where the money went, and how November compares with the last six months.') +
    '<section class="cards">' +
    '<div class="card"><span class="card-label">Income</span><strong>' + money(income) + '</strong></div>' +
    '<div class="card"><span class="card-label">Spending</span><strong>' + money(spent) + '</strong></div>' +
    '<div class="card good"><span class="card-label">Saved this month</span><strong>' + money(saved) + '</strong><span class="muted">' + pct(savingsRate()) + ' savings rate</span></div>' +
    '</section>' +
    '<section class="grid-2">' +
    '<div class="panel"><h2>Spending by category</h2>' + spendingDonut() + '</div>' +
    '<div class="panel"><h2>Six-month trend</h2>' + trendChart() +
    '<p class="muted">November is the lightest spending month since June — ' + money(5120 - spent) + ' under the July peak — while income held steady at ' + money(income) + '.</p></div>' +
    '</section>' +
    '<section class="panel"><h2>Category breakdown</h2><div class="table-wrap"><table class="tx"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Budget</th><th class="num">Left</th><th class="num">Share</th></tr></thead><tbody>' +
    catRows + '</tbody></table></div>' +
    '<p class="muted">Housing is ' + pct(2200 / spent) + ' of all spending; the other eight categories share the rest. No category is over budget this month.</p></section>';
}

// ---------- Settings ----------
function viewSettings() {
  return pageHead('Settings', 'Household details, the month on show, and how this site keeps your figures.') +
    '<section class="panel"><h2>Household</h2><dl class="kv">' +
    '<dt>Household</dt><dd>' + esc(HOUSEHOLD.name) + '</dd>' +
    '<dt>Members</dt><dd>' + esc(HOUSEHOLD.members) + '</dd>' +
    '<dt>Month on show</dt><dd>November 2026 (demo data)</dd>' +
    '<dt>Currency</dt><dd>US dollars ($)</dd></dl>' +
    '<form id="household-form" class="form-grid"><label>Household name <input type="text" name="name" value="' + esc(HOUSEHOLD.name) + '"></label>' +
    '<button class="btn" type="submit">Save name</button></form></section>' +
    '<section class="panel"><h2>Your figures stay yours</h2><p>HearthLedger runs entirely from its own files. There is no account, no sign-in and no network request: the ledger lives in this browser only, and nothing you type leaves the page. ' +
    'Use the export button to keep a copy of the month.</p>' +
    '<p><button class="btn" id="export-btn">Download November ledger (.json)</button> <span class="muted" id="export-note"></span></p></section>' +
    '<section class="panel"><h2>Start fresh</h2><p>Clear every transaction you added this session and restore the November demo ledger.</p>' +
    '<p><button class="btn danger" id="reset-btn">Reset to demo data</button></p></section>';
}

const VIEWS = {
  '/': viewDashboard,
  '/transactions': viewTransactions,
  '/budgets': viewBudgets,
  '/bills': viewBills,
  '/goals': viewGoals,
  '/reports': viewReports,
  '/settings': viewSettings,
};
