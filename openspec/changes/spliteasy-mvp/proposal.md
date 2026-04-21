## Why

Splitting group expenses manually is error-prone and tedious. SplitEasy solves this with a zero-cost, client-only web app that calculates and simplifies who owes whom — no sign-up, no server, no friction.

## What Changes

- **New**: Group management — create a session group and add named participants
- **New**: Expense tracking — log expenses with a name, amount, and payer
- **New**: Debt calculation — greedy algorithm that minimises the number of transactions needed to settle all debts
- **New**: Export — download the debt summary as plain text or a PDF

## Capabilities

### New Capabilities

- `group-management`: Create a group and manage its list of named participants for the current session
- `expense-tracking`: Add, list, and remove expenses (name, amount, payer) within the active group
- `debt-calculation`: Compute and simplify balances using a greedy algorithm; display the minimal set of "A owes B $X" transactions
- `summary-export`: Export the debt summary as downloadable plain text or PDF (via jsPDF)

### Modified Capabilities

*(none — this is a greenfield MVP)*

## Impact

- New Next.js 14 App Router project scaffolded with TypeScript strict mode and Tailwind CSS
- All business logic (debt algorithm, export) runs client-side; no API routes needed
- State shared across views via React Context (no external store)
- jsPDF added as a runtime dependency for PDF generation
- Jest + React Testing Library configured; minimum 80% coverage enforced on the debt-calculation logic
- Deployed to Vercel free tier; no environment variables or secrets required
