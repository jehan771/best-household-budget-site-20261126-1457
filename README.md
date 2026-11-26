# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/jehan771/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/jehan771/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# HearthLedger

A household budget site for the Marlowe family (Maya & Daniel, Lily 9, Noah 7) — built for the
[make.fun competition](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## The site

Seven hash-routed pages, all working offline from static files:

- **Dashboard** — income / spent / left cards, biggest spending, bills coming up, latest transactions.
- **Transactions** — 43 entries, search / category / type filters, add and delete transactions (totals update).
- **Budgets** — 9 category envelopes with per-category budget editing.
- **Bills** — 10 monthly bills, mark paid.
- **Goals** — 4 savings goals, add funds.
- **Reports** — donut per category, 6-month trend, breakdown table.
- **Settings** — rename household, download ledger as .json, reset demo.

Every figure is computed at runtime from one ledger in `app/data.js`.
November 2026: income $9,170.00, spending $4,654.59, left $4,515.41
(savings rate 49.2%). No libraries, no trackers, no network requests —
the site works from `file://` or any static server, on desktop and phone.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library.

## Layout

```
main.ts                  hand-in program
serve.ts                 local static server (dev convenience)
vendor/makefun-frontend.ts  kit library, unchanged
app/
  index.html             shell: header, nav, footer
  style.css              design system
  data.js                the household ledger
  main.js                router and page logic
  views.js               page views
  charts.js              SVG charts
screenshots/            4 real renders of the site (incl. one 390×844 phone view)
shots.json               which view each screenshot shows
LICENSE                  MIT
```

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
