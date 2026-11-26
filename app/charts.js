// HearthLedger — small chart builders. Pure HTML/CSS bars, no canvas, no network.
// Every chart reads the same ledger figures as the rest of the site.

// Horizontal bar: spent vs budget for one category. Widths are relative to budget.
function budgetBar(cat) {
  const spent = spentByCategory(cat.id);
  const used = Math.min(100, (spent / cat.budget) * 100);
  const over = spent > cat.budget;
  const cls = over ? 'bar-fill over' : spent / cat.budget > 0.9 ? 'bar-fill warm' : 'bar-fill';
  return '<div class="bar-track" role="img" aria-label="' + esc(cat.label) + ' spent ' + money(spent) +
    ' of ' + money(cat.budget) + ' budget"><div class="' + cls + '" style="width:' + used.toFixed(1) +
    '%;background:' + cat.color + '"></div></div>';
}

// Vertical grouped bars: income vs spending for the six-month trend.
function trendChart() {
  const max = Math.max.apply(null, TREND.map((m) => Math.max(m.income, m.spent)));
  let rows = '';
  for (const m of TREND) {
    const ih = Math.round((m.income / max) * 100);
    const sh = Math.round((m.spent / max) * 100);
    rows += '<div class="trend-col"><div class="trend-bars">' +
      '<div class="trend-bar income" style="height:' + ih + '%" title="Income ' + money0(m.income) + '"></div>' +
      '<div class="trend-bar spent" style="height:' + sh + '%" title="Spent ' + money0(m.spent) + '"></div>' +
      '</div><div class="trend-label">' + m.month + '</div>' +
      '<div class="trend-nums">' + money0(m.income) + ' / ' + money0(m.spent) + '</div></div>';
  }
  return '<div class="trend-chart">' + rows + '</div>' +
    '<p class="legend"><span class="swatch income"></span> Income &nbsp; <span class="swatch spent"></span> Spending</p>';
}

// Donut of spending by category, drawn as a conic-gradient ring with a legend.
function spendingDonut() {
  const total = totalSpent();
  let acc = 0;
  const stops = [];
  for (const c of CATEGORIES) {
    const s = spentByCategory(c.id);
    const from = (acc / total) * 360;
    acc += s;
    const to = (acc / total) * 360;
    stops.push(c.color + ' ' + from.toFixed(1) + 'deg ' + to.toFixed(1) + 'deg');
  }
  let legend = '';
  for (const c of CATEGORIES) {
    const s = spentByCategory(c.id);
    legend += '<li><span class="dot" style="background:' + c.color + '"></span>' + esc(c.label) +
      ' <b>' + money(s) + '</b> <span class="muted">' + pct(s / total) + '</span></li>';
  }
  return '<div class="donut-wrap"><div class="donut" style="background:conic-gradient(' + stops.join(',') +
    ')"><div class="donut-hole"><strong>' + money0(total) + '</strong><span>spent in Nov</span></div></div>' +
    '<ul class="donut-legend">' + legend + '</ul></div>';
}

// Savings-goal progress bar.
function goalBar(goal) {
  const done = Math.min(100, (goal.saved / goal.target) * 100);
  return '<div class="bar-track"><div class="bar-fill" style="width:' + done.toFixed(1) +
    '%;background:#1d5c4d"></div></div>';
}
