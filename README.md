# FinTrack

FinTrack is a responsive personal finance workspace for recording income and expenses, setting category budgets, reviewing spending patterns, and tracking savings goals. It runs entirely in the browser and keeps records in that browser's local storage.

## Features

- Dashboard with recorded net balance, period income and expenses, cash-flow chart, category breakdown, recent activity, budgets, and savings goals.
- Transaction entry, editing, details, confirmation before deletion, search, category/type filters, date ranges, and sort order.
- Monthly category budgets with live spending, remaining amount, near-limit and exceeded states, and duplicate category/month protection.
- Analytics with date filters, dynamic charts, summary figures, and CSV export.
- Savings goals with progress updates, completion and overdue states.
- Currency, date format, and appearance preferences; JSON backup export and validated restore; demo workspace and clear-data actions.
- Responsive desktop and mobile navigation, keyboard focus styles, reduced-motion support, empty states, and action feedback.

## Technology

React, TypeScript, Vite, Tailwind CSS, React Router, Recharts, Lucide React, and date-fns. FinTrack has no required backend, bank connection, API key, or paid service.

## Run locally

Install Node.js 20.19 or newer, then from this folder:

```powershell
pnpm install
pnpm dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). npm also works with `npm install` and `npm run dev`.

## Production build

```powershell
pnpm build
pnpm preview
```

The production bundle is written to `dist/`.

## Publish with GitHub Pages

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. Push the project to a GitHub repository on the `main` branch. The workflow installs dependencies, builds the Vite site with the repository path as its base URL, and publishes the `dist/` folder to GitHub Pages. It also supports manual runs from the Actions tab. App navigation uses URL hashes so routes work when hosted under a repository subpath. The source repository and site are public when you choose public visibility; the app itself stores each visitor's finance records only in that visitor's browser.

Live site: https://diktech2892.github.io/FinTrack/

## Local storage, backup, and restore

Transactions, budgets, goals, and preferences are stored under the `fintrack:data:v1` key in this browser profile. They remain on this device and do not synchronize to other devices. Clearing browser site data can remove them, so export a JSON backup from **Settings → Privacy & data** for safekeeping. Importing a backup validates its records and, after confirmation, replaces the current local workspace. The demo action also replaces existing records with clearly identified sample transactions, budgets, and goals. Clear data removes all FinTrack records from this browser.

## Known limitations

- FinTrack does not connect to financial institutions, verify bank balances, execute payments, or provide financial advice.
- Local browser data is not encrypted by FinTrack and does not sync between browsers or devices. Use a trusted device and keep backups private.
- The system appearance option currently uses the light theme; select Light or Dark directly for a consistent appearance.
- This workspace was not configured with an automated browser test suite.
