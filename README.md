# ADP terms-acceptance prototype (Client Account Authorization)

**Live:** https://1-800accountant.github.io/adp-terms-acceptance-prototype/

A single-page Client Portal mockup of the screen where a client reviews and
signs the terms authorizing ADP to debit their bank account for payroll — the
**Client Account Authorization (CAA)**. It is faithful to ADP's
[`TermsAndConditionsAccept`](https://e.adp.ai/docs/public/API/mutations/TermsAndConditionsAccept/)
GraphQL mutation, backed by static mock data (no real API calls).

## Run

```bash
npm install
npm run dev      # http://localhost:5179
npm test         # vitest (52 tests)
npm run build    # tsc + vite production build
```

## What it shows

- **Account summary** — the business and the bank account the authorization
  applies to (the CAA flow retrieves the client's bank details).
- **Authorization terms** — scrollable ACH-debit / CAA legal language; the
  Accept button is gated until the client scrolls through it.
- **Draw-to-sign signature** — a `<canvas>` the client signs on; the drawing is
  exported as a base64 PNG, matching ADP's `signature` field.
- **Developer view** — a collapsible panel showing the exact
  `TermsAndConditionsAccept` `$input` payload the form builds.
- **Success state** — reflects the mutation's CAA event chaining: on acceptance
  a Client Account Authorization document is "generated" and shown with a
  (mock) download link, alongside the reference id, timestamp, and the captured
  signature image.

### Mutation field mapping

| Mutation field        | Source on the page                            |
|-----------------------|-----------------------------------------------|
| `acceptanceIndicator` | "I have read and agree" checkbox              |
| `associateID`         | Mock signed-in associate                      |
| `authorizationType`   | Fixed to `"CAA"`                              |
| `clientID`            | Mock ADP client                               |
| `date`                | Auto-filled acceptance date                   |
| `signature`           | Base64 PNG from the signature canvas          |

## Stack & conventions

React 19 + Vite + TypeScript. Reuses the portal-styled `src/ui` kit and
`src/styles/tokens.css` from `payroll-gusto-prototype-portal` verbatim; screen
CSS lives in `src/styles/app.css`. Cascade order (set in `main.tsx`):
`tokens.css` → `ui.css` → `app.css`.

## Scope

CAA (bank-debit authorization), happy path only. Simulated `validationErrors`,
RAA / "All" authorization types, and real ADP API calls are out of scope. See
`docs/plans/2026-07-22-adp-caa-terms-acceptance-design.md`.

## Docs

- [Feature & use-case requirements](docs/requirements.md) — what the screen does,
  the business rules, and the use cases it serves (illustrated, non-technical).
- [Design doc](docs/plans/2026-07-22-adp-caa-terms-acceptance-design.md) — the
  approved design and mutation mapping.
