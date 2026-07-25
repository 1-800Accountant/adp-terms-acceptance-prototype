# ADP Client Account Authorization (CAA) — feature & use-case requirements

**Product:** 1-800Accountant Client Portal — payroll setup
**Screen:** Authorize your bank account for payroll (Client Account Authorization)
**Status:** Prototype (mock data; faithful to ADP's `TermsAndConditionsAccept` mutation)
**Live:** https://1-800accountant.github.io/adp-terms-acceptance-prototype/

> This document describes **what the screen does and why** — its features, the
> business rules behind them, and the situations they serve. It is not a build
> spec and does not describe the code.

---

## 1. Purpose

When a client signs up for payroll, they must legally authorize 1-800Accountant
and its processing partner (ADP) to withdraw money from their bank account to
fund payroll and payroll taxes. This screen is where that authorization happens:
the client reviews the terms, signs, and consents — and in return the system
produces a **Client Account Authorization (CAA)** record that permits ACH debits
against the specified account.

The screen exists to make a legally binding, auditable authorization feel simple
and trustworthy: one page, clear stakes, an obvious signature, and immediate
proof it worked.

---

## 2. Who uses it

| Actor | Description | What they need from the screen |
|-------|-------------|-------------------------------|
| **Client signer** | The business owner / authorized signer on the bank account (the ADP "associate"). | Understand exactly what they're agreeing to, sign confidently, and get confirmation. |
| **1-800Accountant / ADP (system)** | The party that will debit the account and must hold a valid, signed authorization. | A complete, timestamped acceptance record with a captured signature. |
| **Internal reviewer / developer** | Staff validating that the screen produces the right authorization data. | A transparent view of the exact authorization payload. |

---

## 3. The client journey (happy path)

```mermaid
flowchart TD
    A[Client lands on the authorize page] --> B[Reviews the business & bank<br/>account the debit applies to]
    B --> C[Scrolls through the full<br/>authorization terms]
    C --> D[Draws their signature]
    D --> E[Types legal name<br/>confirms the date]
    E --> F[Checks the agreement box]
    F --> G{All four steps done?}
    G -- No --> H[Checklist shows what's<br/>still required · Accept stays off]
    H --> C
    G -- Yes --> I[Accept and authorize]
    I --> J[Authorization complete]
    J --> K[CAA document generated<br/>· reference · signature on file]
```

**Use case — "I'm setting up payroll and need to authorize my bank account":**
The client opens the page, confirms it names their business and the correct
account, reads the debit terms, signs by hand, confirms their name, agrees, and
clicks **Accept and authorize**. They immediately see a confirmation with a
reference number and their signed authorization document.

---

## 4. Feature catalog

Each feature below is described by **what the client sees**, **what it's for**,
and **the rules that govern it**.

### 4.1 Secure portal framing
- **What:** The page sits inside the Client Portal with the 1-800Accountant
  wordmark and a "Secure session" indicator.
- **For:** Reassuring the client that a financial authorization is happening in a
  trusted, secure place.
- **Rules:** This is a single-task screen — there is no distracting navigation
  away from the authorization.

### 4.2 Header & plain-language stakes
- **What:** An overline ("Payroll setup"), the title "Authorize your bank account
  for payroll," and one sentence stating that 1-800Accountant and ADP will debit
  the account for payroll and payroll taxes.
- **For:** The client knows, before reading legal text, exactly what they're about
  to permit.

### 4.3 Account summary (what's being authorized)
- **What:** A read-only card showing the **business** (name, EIN, client id) and
  the **bank account** (bank name, masked number `••••1234`, account type,
  nickname).
- **For:** The client confirms the authorization applies to the right business and
  the right account before signing.
- **Rules:** The account number is always masked to the last four digits. This
  data mirrors the account details the CAA authorization is built from.

### 4.4 CAA scope indicator
- **What:** A labeled tag identifying this as a **Client Account Authorization
  (CAA)**.
- **For:** Distinguishes a bank-debit authorization from other kinds of terms
  acceptance, so the stakes are unambiguous.

### 4.5 Authorization terms with review gating
- **What:** A scrollable panel containing the full ACH-debit / CAA legal language
  (debit timing, tax deposits, reversals, revocation, accuracy, electronic
  signature consent). A status tag reads **"Scroll to review"** and flips to
  **"Reviewed"** once the client reaches the bottom.
- **For:** Ensures the client is given — and demonstrably moves through — the
  complete terms before they can accept.
- **Rules:** Acceptance cannot be completed until the terms have been scrolled
  through in full.

### 4.6 Draw-to-sign signature
- **What:** A signature area the client signs in with a mouse, finger, or pen,
  with a **Clear** button to redo it. A "Sign here" prompt and baseline guide the
  client.
- **For:** Captures a real, handwritten-style signature as the legally meaningful
  mark of consent — the equivalent of signing a paper authorization.
- **Rules:** A signature is required to authorize. The captured signature is
  retained with the acceptance record and shown back to the client on
  confirmation. **Clear** removes it and returns the pad to empty.

### 4.7 Legal name & acceptance date
- **What:** A **legal name** field (the authorized signer's full name) and a
  **date** field pre-filled with today's date.
- **For:** Names the human standing behind the signature and records when consent
  was given.
- **Rules:** Legal name is required. The date is set automatically and shown for
  transparency.

### 4.8 Agreement confirmation
- **What:** A checkbox: "I have read and agree to the Client Account Authorization
  terms above, and I am an authorized signer on the account ending in ####."
- **For:** An explicit, affirmative statement of consent **and** of the signer's
  authority over the account.
- **Rules:** The box must be checked to authorize.

### 4.9 "Before you can authorize" checklist
- **What:** Whenever the authorization is incomplete, a live checklist lists only
  the steps still outstanding (review terms, draw signature, enter name, check the
  box). It disappears when everything is satisfied.
- **For:** The client is never left guessing why they can't proceed — the path to
  "done" is always visible.

### 4.10 Accept / Cancel actions
- **What:** A primary **Accept and authorize** button and a secondary **Cancel**.
- **For:** Commit the authorization, or back out.
- **Rules:** **Accept** is disabled until all four requirements are met, so an
  incomplete or unsigned authorization can never be submitted.

### 4.11 Developer payload view
- **What:** A collapsible "Developer view" that reveals the exact authorization
  payload (with the signature abbreviated for readability).
- **For:** Lets internal reviewers confirm the screen produces a correct,
  ADP-shaped authorization without reading the terms as a client would.
- **Rules:** This panel is internal-facing context, not part of the client's
  signing task.

### 4.12 Confirmation & generated authorization
- **What:** On success the form is replaced by a confirmation showing: a status
  badge and "Authorization complete," a **reference id**, the **authorization type
  (CAA)**, the **acceptance timestamp**, the **effective date**, the **bank
  account**, **who signed**, and the **captured signature image**. Below it, the
  generated **Client Account Authorization document** appears with a **Download
  (PDF)** action.
- **For:** Immediate, tangible proof the authorization succeeded — and access to
  the resulting document for the client's records.
- **Rules:** Accepting a CAA automatically generates the authorization document
  from the account on file (see §6). A **Start over** control resets the demo.

---

## 5. Acceptance gating — the core business rule

The single most important behavior: **an authorization can only be submitted when
it is complete and valid.** Four conditions must all be true.

```mermaid
stateDiagram-v2
    [*] --> Incomplete
    Incomplete --> Incomplete: any requirement unmet<br/>(checklist shown, Accept disabled)
    Incomplete --> Ready: terms reviewed +<br/>signature drawn +<br/>legal name entered +<br/>box checked
    Ready --> Incomplete: signature cleared /<br/>box unchecked
    Ready --> Complete: Accept and authorize
    Complete --> [*]: CAA recorded + document generated
```

| # | Requirement | Why it matters |
|---|-------------|----------------|
| 1 | Terms scrolled through | The client was shown the complete authorization. |
| 2 | Signature drawn | A legally meaningful mark of consent exists. |
| 3 | Legal name entered | The signer is identified by name. |
| 4 | Agreement box checked | Explicit consent and confirmation of signing authority. |

Until all four are met, **Accept and authorize** stays disabled and the checklist
shows exactly what's left.

---

## 6. Mapping to the authorization record

The screen assembles the same authorization record ADP's `TermsAndConditionsAccept`
mutation expects. This table describes the **meaning** of each piece — not its
code.

| Authorization field | Where it comes from on the screen | Meaning |
|---------------------|-----------------------------------|---------|
| Acceptance indicator | The agreement checkbox | The client affirmatively accepted. |
| Signer id | The signed-in client contact | Who is authorizing. |
| Authorization type | Fixed to **CAA** for this screen | A bank-account (ACH debit) authorization. |
| Client id | The business on the account summary | Which client the authorization belongs to. |
| Date | The acceptance date field | When consent was given. |
| Signature | The draw-to-sign pad (image) | The handwritten mark of consent. |

**Event chaining (why CAA is special):** because this is a **CAA**, a successful
acceptance doesn't just record consent — it **generates a Client Account
Authorization document** from the client's bank details. That generated document
is what the confirmation screen surfaces for download.

---

## 7. Key use cases & scenarios

### UC-1 — Authorize bank debits for payroll (primary)
A client completes review, signature, name, and agreement, then accepts. They
receive a confirmation with a reference id and a downloadable authorization
document. **Outcome:** ADP is authorized to debit the account for payroll.

### UC-2 — Client tries to accept too early
A client clicks around expecting to accept before signing. **Behavior:** Accept is
disabled and the checklist names the missing steps. **Outcome:** no incomplete
authorization is possible; the client is guided to finish.

### UC-3 — Client redoes their signature
A client's signature comes out messy. They press **Clear** and sign again.
**Behavior:** the prior mark is discarded and the authorization is briefly
incomplete again until a new signature exists. **Outcome:** the client submits a
signature they're happy with.

### UC-4 — Client confirms the right account
A client with multiple accounts checks the account summary and the "ending in
####" language in the agreement line. **Outcome:** confidence that the correct
account is being authorized before signing.

### UC-5 — Internal reviewer validates the authorization
A reviewer opens the developer view to confirm the authorization is CAA-typed and
carries the expected client, signer, date, and signature. **Outcome:** the screen
is verified to produce a correct authorization without submitting one.

### UC-6 — Client keeps a copy
After accepting, the client downloads the generated Client Account Authorization
document for their records. **Outcome:** the client retains proof of what they
authorized.

---

## 8. Trust, clarity & accessibility expectations

- **Masked account numbers** — only the last four digits are ever shown.
- **Plain-language summary first** — the client understands the stakes before the
  legal text.
- **No dark patterns** — the terms must be reviewed and the consent is explicit;
  nothing is pre-checked or hidden.
- **Immediate proof** — success is shown on-screen with a reference and the signed
  document, not just a silent state change.
- **Readable and reachable** — the terms panel is focusable and scrollable, the
  signature works with mouse/touch/pen, and the layout adapts to small screens.
- **On brand** — 1-800Accountant styling (Poppins, portal colors, sentence case,
  no emoji) so the page reads as part of the portal.

---

## 9. Out of scope (this prototype)

- Authorization types other than **CAA** (e.g. RAA, "All").
- Error/rejection handling (e.g. validation failures returned by the service).
- Real ADP API calls, authentication, or a real generated PDF.
- Managing or revoking an authorization after it's been given.

---

## 10. Glossary

| Term | Meaning |
|------|---------|
| **CAA** | Client Account Authorization — permission to debit a client's bank account (ACH) for payroll and taxes. |
| **ACH debit** | An electronic withdrawal from a bank account. |
| **Associate / signer** | The authorized individual accepting on the client's behalf. |
| **Acceptance record** | The signed, timestamped authorization the screen produces. |
| **Event chaining** | Accepting a CAA automatically generates the related authorization document. |
