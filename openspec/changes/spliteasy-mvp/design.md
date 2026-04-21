## Context

SplitEasy is a greenfield client-side app. There is no existing codebase to migrate. The constraint is zero infrastructure cost, which rules out any server-side processing or persistent storage. All logic must run in the browser.

## Goals / Non-Goals

**Goals:**
- Ship a working Next.js 14 App Router project with TypeScript strict mode and Tailwind CSS
- Implement all business logic (group, expenses, debt algorithm, export) as pure client-side TypeScript modules
- Share state across the three views using a single React Context provider
- Achieve ≥ 80% test coverage on the debt-calculation module
- Deploy to Vercel with zero configuration

**Non-Goals:**
- Persistent storage (localStorage, cookies, database)
- Server-side API routes
- User authentication or sessions
- Multi-currency or locale-aware formatting beyond COP/generic number display

## Decisions

### 1. Next.js 14 App Router with a single client layout
**Decision**: All pages are Client Components (`"use client"`); no Server Components are needed.  
**Why**: The entire app state lives in React Context, which cannot be serialized server-side. Forcing everything client-side avoids hydration mismatches and keeps the mental model simple.  
**Alternative considered**: Pages Router — rejected because App Router is the current standard and aligns better with future extensibility.

### 2. React Context for state (no external store)
**Decision**: One `AppContext` holds `participants`, `expenses`, and derived `settlements`. Reducer pattern (`useReducer`) manages mutations.  
**Why**: The state graph is small and acyclic; a full state library (Zustand, Redux) would be premature. Context + useReducer is sufficient and has no extra dependencies.  
**Alternative considered**: Zustand — rejected to keep the dependency list minimal for an MVP.

### 3. Greedy debt-simplification algorithm
**Decision**: Compute net balances per participant, then repeatedly match the largest creditor with the largest debtor until all balances are zero.  
**Why**: O(n log n) and produces the minimum number of transactions for the common case. Simple enough to unit-test exhaustively.  
**Alternative considered**: Exact minimum-transactions (NP-hard) — rejected; overkill for groups typically ≤ 20 people.

### 4. jsPDF for PDF export (no server rendering)
**Decision**: Use `jsPDF` to generate the PDF entirely in the browser and trigger a download.  
**Why**: No server call needed; works offline; MIT license.  
**Alternative considered**: `@react-pdf/renderer` — heavier bundle, more complex API for a plain text-like output.

### 5. File/folder structure
```
app/
  layout.tsx          # AppProvider wrapper
  page.tsx            # Step 1 — Group setup
  expenses/page.tsx   # Step 2 — Expense entry
  summary/page.tsx    # Step 3 — Debt summary + export
lib/
  types.ts            # Participant, Expense, Settlement interfaces
  debtCalculator.ts   # Pure function: calculateSettlements(participants, expenses)
  exportUtils.ts      # generateTextSummary / generatePDF
context/
  AppContext.tsx       # AppProvider + useAppContext hook
```

### 6. Testing scope
**Decision**: Unit-test `debtCalculator.ts` exhaustively (≥ 80% coverage gate). Smoke-test critical UI paths with React Testing Library.  
**Why**: The algorithm is the only non-trivial logic; UI tests for CRUD forms add coverage but the algorithm is where silent bugs hide.

## Risks / Trade-offs

- **State lost on refresh** → Acceptable for MVP; no persistence is explicitly out of scope. Users are expected to complete a session in one sitting.
- **Large groups with many expenses** → The greedy algorithm degrades gracefully but the UI has no pagination. Acceptable at MVP scale (< 20 participants, < 100 expenses).
- **jsPDF bundle size (~250 KB gzip)** → Loaded only when the user requests a PDF (dynamic import). No impact on initial page load.
- **No input sanitisation beyond basic validation** → Since there is no backend, XSS via React's JSX escaping is handled automatically. No additional risk surface.
