// HearthLedger — router and wiring. Hash routes, one view per page; every
// control on every page does what it says, against the ledger in data.js.

function currentRoute() {
  const h = window.location.hash || '#/';
  const path = h.slice(1).split('?')[0] || '/';
  return VIEWS[path] ? path : '/';
}

function routeQuery() {
  const h = window.location.hash || '#/';
  const q = h.indexOf('?') === -1 ? '' : h.slice(h.indexOf('?') + 1);
  const out = {};
  for (const pair of q.split('&')) {
    if (!pair) continue;
    const kv = pair.split('=');
    out[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
  }
  return out;
}

function render() {
  const route = currentRoute();
  const view = VIEWS[route];
  document.getElementById('view').innerHTML = view(routeQuery());
  document.querySelectorAll('nav a').forEach((a) => {
    if (a.getAttribute('href') === '#' + route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  wirePage(route);
  window.scrollTo(0, 0);
}

function rerender() { render(); }

function wirePage(route) {
  // ---- transactions: filter, add, delete ----
  const filterForm = document.getElementById('tx-filter');
  if (filterForm) {
    filterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(filterForm);
      const parts = [];
      if (fd.get('q')) parts.push('q=' + encodeURIComponent(fd.get('q')));
      if (fd.get('cat')) parts.push('cat=' + encodeURIComponent(fd.get('cat')));
      if (fd.get('type')) parts.push('type=' + encodeURIComponent(fd.get('type')));
      window.location.hash = '#/transactions' + (parts.length ? '?' + parts.join('&') : '');
    });
  }
  const addForm = document.getElementById('tx-add');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(addForm);
      const amount = Math.round(parseFloat(fd.get('amount')) * 100) / 100;
      if (!amount || amount <= 0) return;
      LEDGER.push({
        id: 'u' + Date.now().toString(36),
        date: fd.get('date') || '2026-11-26',
        desc: String(fd.get('desc')).trim(),
        cat: fd.get('type') === 'income' ? null : fd.get('cat'),
        type: fd.get('type'),
        amount: amount,
      });
      rerender();
      const note = document.createElement('p');
      note.className = 'flash';
      note.textContent = 'Added ' + money(amount) + ' — totals updated everywhere.';
      document.getElementById('view').prepend(note);
    });
  }
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = LEDGER.findIndex((t) => t.id === btn.getAttribute('data-del'));
      if (i !== -1) LEDGER.splice(i, 1);
      rerender();
    });
  });

  // ---- budgets: edit a monthly amount ----
  document.querySelectorAll('.budget-edit').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const cat = CATEGORIES.find((c) => c.id === form.getAttribute('data-cat'));
      const v = parseFloat(new FormData(form).get('budget'));
      if (cat && v >= 0) cat.budget = Math.round(v);
      rerender();
    });
  });

  // ---- bills: mark paid ----
  document.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bill = BILLS.find((b) => b.id === btn.getAttribute('data-pay'));
      if (bill) {
        bill.status = 'paid';
        bill.paidDate = '2026-11-26';
      }
      rerender();
    });
  });

  // ---- goals: add savings ----
  document.querySelectorAll('.goal-add').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const goal = GOALS.find((g) => g.id === form.getAttribute('data-goal'));
      const v = parseFloat(new FormData(form).get('add'));
      if (goal && v > 0) goal.saved = Math.round((goal.saved + v) * 100) / 100;
      rerender();
    });
  });

  // ---- settings: rename, export, reset ----
  const hhForm = document.getElementById('household-form');
  if (hhForm) {
    hhForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = String(new FormData(hhForm).get('name')).trim();
      if (name) {
        HOUSEHOLD.name = name;
        document.getElementById('brand-name').textContent = name;
        rerender();
      }
    });
  }
  const exportBtn = document.getElementById('export-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ household: HOUSEHOLD.name, month: HOUSEHOLD.month, ledger: LEDGER }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'marlowe-november-2026-ledger.json';
      a.click();
      document.getElementById('export-note').textContent = 'Ledger downloaded — ' + LEDGER.length + ' transactions.';
    });
  }
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      window.location.hash = '#/';
      window.location.reload();
    });
  }
}

window.addEventListener('hashchange', render);
document.addEventListener('DOMContentLoaded', render);
