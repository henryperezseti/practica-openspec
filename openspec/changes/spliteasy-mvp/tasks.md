## 1. Project Scaffold

- [x] 1.1 Bootstrap Next.js 14 App Router project with TypeScript strict mode (`npx create-next-app@latest`)
- [x] 1.2 Install and configure Tailwind CSS
- [x] 1.3 Install jsPDF (`npm install jspdf`)
- [x] 1.4 Configure Jest and React Testing Library
- [x] 1.5 Configure ESLint and Prettier

## 2. Types and Domain Model

- [x] 2.1 Define `Participant`, `Expense`, and `Settlement` TypeScript interfaces in `lib/types.ts`
- [x] 2.2 Add named constants for minimum group size and rounding precision

## 3. State Management

- [x] 3.1 Create `AppContext` with `useReducer` holding `participants` and `expenses` arrays
- [x] 3.2 Implement reducer actions: `ADD_PARTICIPANT`, `REMOVE_PARTICIPANT`, `ADD_EXPENSE`, `DELETE_EXPENSE`
- [x] 3.3 Expose `useAppContext` hook and wrap `app/layout.tsx` with `AppProvider`

## 4. Debt Calculation Module

- [x] 4.1 Implement `calculateNetBalances(participants, expenses)` pure function in `lib/debtCalculator.ts`
- [x] 4.2 Implement greedy `simplifyDebts(balances)` function that returns `Settlement[]`
- [x] 4.3 Apply two-decimal rounding to all settlement amounts
- [x] 4.4 Write unit tests covering: two-person debt, three-person simplification, already-settled group, zero expenses, rounding edge cases

## 5. Group Management View (`app/page.tsx`)

- [x] 5.1 Build participant name input with add-on-confirm behaviour
- [x] 5.2 Implement duplicate and empty-name validation with inline error messages
- [x] 5.3 Render participants list with remove button (disabled once expenses exist)
- [x] 5.4 Enable "Next" button only when ≥ 2 participants; navigate to `/expenses`
- [x] 5.5 Write RTL tests for validation and navigation guard

## 6. Expense Tracking View (`app/expenses/page.tsx`)

- [x] 6.1 Build expense form: description input, amount input, payer dropdown (populated from participants)
- [x] 6.2 Implement validation: non-empty description, amount > 0, payer selected
- [x] 6.3 Dispatch `ADD_EXPENSE` on valid submission and reset form
- [x] 6.4 Render expense list showing description, amount, payer name, and delete button
- [x] 6.5 Implement delete expense via `DELETE_EXPENSE` action
- [x] 6.6 Add "View Summary" navigation link to `/summary`
- [x] 6.7 Write RTL tests for form validation and expense list updates

## 7. Export Utilities

- [x] 7.1 Implement `generateTextSummary(participants, expenses, settlements)` returning a formatted string in `lib/exportUtils.ts`
- [x] 7.2 Implement `generatePDF(participants, expenses, settlements)` using dynamic `import('jspdf')` and triggering browser download
- [x] 7.3 Write unit tests for `generateTextSummary` output format

## 8. Summary View (`app/summary/page.tsx`)

- [x] 8.1 Derive settlements from context using `calculateNetBalances` + `simplifyDebts` on render
- [x] 8.2 Render settlement list as "X owes Y $amount"; show "No payments needed" when empty
- [x] 8.3 Add "Export as Text" button that calls `generateTextSummary` and downloads the file
- [x] 8.4 Add "Export as PDF" button that calls `generatePDF`; disable both buttons when no expenses exist
- [x] 8.5 Write RTL tests for settlement display, no-debt message, and disabled export state

## 9. Quality Gate

- [x] 9.1 Run `npm run lint` and resolve all errors
- [x] 9.2 Run `npm run test` and confirm ≥ 80% coverage
- [x] 9.3 Manual walkthrough: create group → add expenses → verify settlements → export text → export PDF
