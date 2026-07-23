# ADP Client Account Authorization (CAA) — terms-acceptance page

**Date:** 2026-07-22
**Status:** Approved
**Owner:** whansen@1800accountant.com

## Purpose

Mock up the Client Portal screen where a client reviews and accepts the terms
for ADP payroll and, specifically, authorizes ADP to debit their bank account.
The screen is faithful to ADP's `TermsAndConditionsAccept` GraphQL mutation
(https://e.adp.ai/docs/public/API/mutations/TermsAndConditionsAccept/).

### Mutation mapping

The Accept action assembles the exact payload the mutation expects:

| Mutation field       | Type    | Source on the page                                   |
|----------------------|---------|------------------------------------------------------|
| `acceptanceIndicator`| Boolean | The "I have read and agree" checkbox                 |
| `associateID`        | String  | Mock signed-in associate (client contact)            |
| `authorizationType`  | String  | Fixed to `"CAA"` (Client Account Authorization)      |
| `clientID`           | String  | Mock ADP client                                      |
| `date`               | Date    | Auto-filled acceptance date (today)                  |
| `signature`          | String  | Base64 PNG exported from the draw-to-sign canvas     |

On success the mutation "chains to generate a Client Account Authorization
document" from the client's bank details — the page's success state reflects
that by showing the generated CAA document with a (mock) download link.

## Scope

- Single focused page inside light Client Portal chrome (logo top bar + centered
  content column — no full nav drawer).
- CAA (bank-debit authorization) scenario only.
- Happy path only. No simulated `validationErrors` flow (deferred).

## Stack & conventions

- React 19 + Vite + TypeScript, matching `payroll-gusto-prototype-portal`.
- Reuses the local `src/ui` kit (Button, Card, Field, Input, Chip, Dialog…) and
  `src/styles/tokens.css` + `src/ui/ui.css` verbatim. Screen CSS lives in a fresh
  `src/styles/app.css`.
- Runs on port **5179**.
- Cascade order: `tokens.css` → `ui.css` → `app.css` (set in `main.tsx`).

## Screen structure (top → bottom)

1. **Top bar** — 1-800Accountant wordmark, page context, secure-session note.
2. **Header** — overline "Payroll setup", H1 "Authorize your bank account for
   payroll", one-line subtitle.
3. **Account summary card** (read-only) — bank name, account nickname, masked
   number (`••••1234`), business (client) name. Mirrors the CAA flow retrieving
   the client's bank details.
4. **Authorization terms** — scrollable bordered panel of ACH debit / CAA legal
   text. The Accept button is gated until the client scrolls to the bottom;
   a "scroll to review" hint shows until then.
5. **Signature block**
   - Draw-to-sign `<canvas>` (mouse + touch/pointer), with a "Clear" button.
     Exports `toDataURL('image/png')` → base64 for the `signature` field.
   - Typed legal name (`Input` + `Field`).
   - Auto-filled acceptance date (read-only, today).
   - Acceptance checkbox → `acceptanceIndicator`.
6. **Actions** — primary "Accept and authorize" (disabled until: terms scrolled
   + signature drawn + legal name entered + box checked), secondary "Cancel".
   Inline validation for missing items.
7. **Developer payload peek (A)** — a collapsible panel showing the JSON that
   would be POSTed to `TermsAndConditionsAccept` (signature truncated for
   readability). Ties the mock directly to the referenced API.
8. **Success state** — replaces the form on submit: "Authorization complete",
   the rendered signature image, timestamp + mock reference ID, and a line
   noting the generated CAA document with a (mock) "Download authorization
   (PDF)" link.

## Brand

Poppins; the portal's standard contained button for the primary CTA (this DS
maps `primary` → solid blue and reserves orange for VTO); teal for focus/chrome
accents; 8px card radius; sentence case; no emoji.

## Testing (vitest)

- Accept-gating logic: button disabled until all four conditions met.
- Signature capture: drawing on the canvas yields a non-empty base64 data URL,
  and the assembled payload carries `authorizationType: "CAA"` and
  `acceptanceIndicator: true`.

## Out of scope / deferred

- Simulated `validationErrors` return (option B, skipped).
- RAA / "All" authorization types.
- Real ADP API calls or auth.
