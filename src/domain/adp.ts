/**
 * Mock ADP domain for the Client Account Authorization (CAA) terms-acceptance
 * page. Everything here is faithful to the shape of ADP's
 * `TermsAndConditionsAccept` mutation
 * (https://e.adp.ai/docs/public/API/mutations/TermsAndConditionsAccept/)
 * but backed by static seed data — there is no real API call.
 */

/** The `authorizationType` enum values the mutation accepts. */
export type AuthorizationType = 'CAA' | 'RAA' | 'All';

/** Input payload for the `TermsAndConditionsAccept` mutation. */
export interface TermsAndConditionsAcceptInput {
  /** Flags whether terms have been accepted. */
  acceptanceIndicator: boolean;
  /** Unique identifier for the accepting associate. */
  associateID: string;
  /** 'CAA' (Client Account Authorization), 'RAA', or 'All'. */
  authorizationType: AuthorizationType;
  /** Client identifier. */
  clientID: string;
  /** Acceptance date (ISO yyyy-mm-dd). */
  date: string;
  /** Base64-encoded string representing the signature image. */
  signature: string;
}

/** A bank account the CAA authorization applies to. */
export interface BankAccount {
  bankName: string;
  nickname: string;
  /** Last four digits only — the page masks the rest. */
  last4: string;
  accountType: 'Checking' | 'Savings';
  routingLast4: string;
}

/** The signed-in client contact (ADP "associate"). */
export interface Associate {
  associateID: string;
  fullName: string;
  title: string;
}

/** The ADP client (the business). */
export interface AdpClient {
  clientID: string;
  businessName: string;
  ein: string;
}

// ---------------------------------------------------------------------------
// Seed data — one client, one associate, one bank account.
// ---------------------------------------------------------------------------

export const CLIENT: AdpClient = {
  clientID: 'CLT-4821990',
  businessName: 'Hansen Creative LLC',
  ein: '84-3921004',
};

export const ASSOCIATE: Associate = {
  associateID: 'ASC-77120043',
  fullName: 'Wade Hansen',
  title: 'Owner',
};

export const BANK_ACCOUNT: BankAccount = {
  bankName: 'Chase Business Complete Banking',
  nickname: 'Operating account',
  last4: '4471',
  accountType: 'Checking',
  routingLast4: '0021',
};

/**
 * The CAA / ACH debit authorization language shown in the scrollable terms
 * panel. Plain paragraphs; the component renders each as its own block.
 */
export const CAA_TERMS: string[] = [
  'Client Account Authorization (CAA) — ACH debit authorization',
  `By signing below, ${CLIENT.businessName} ("you") authorizes 1-800Accountant and its payroll processing partner, ADP, to initiate electronic debit entries (ACH) to the bank account identified above for the purpose of funding payroll, payroll tax deposits, and related payroll service fees.`,
  'You represent that you are an authorized signer on the account identified above and that the account is a business account maintained at a U.S. financial institution. You authorize debits in the amounts and on the dates required to satisfy each payroll you approve, together with any associated federal, state, and local payroll tax liabilities.',
  'Debit timing. Funds will generally be withdrawn one to two banking days before each payroll check date. You agree to maintain sufficient collected funds in the account to cover each debit as of the applicable withdrawal date. Insufficient funds may result in returned-item fees, delayed payroll, and suspension of payroll services.',
  'Tax deposits. You authorize the withdrawal of amounts necessary to remit payroll taxes to the appropriate taxing authorities on your behalf. You remain responsible for the accuracy of the wage and tax information you approve for each payroll.',
  'Reversals and corrections. You authorize reasonable adjustments, reversals, and re-debits to correct processing errors, in accordance with the NACHA Operating Rules governing ACH transactions.',
  'Duration and revocation. This authorization remains in effect until you revoke it in writing with at least three banking days notice, or until your payroll service is terminated. Revoking this authorization may prevent 1-800Accountant and ADP from processing payroll and tax payments on your behalf.',
  'Accuracy of information. You confirm that the business, tax identification, and bank account information provided is complete and accurate, and you agree to promptly notify us of any changes to the bank account identified above.',
  'Electronic records and signature. You consent to the use of electronic records and signatures for this authorization and agree that your electronic signature below is the legal equivalent of your handwritten signature and evidences your acceptance of these terms.',
];

/** Today as an ISO yyyy-mm-dd string (no time component). */
export function todayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Format an ISO yyyy-mm-dd as a human date, e.g. "July 22, 2026". */
export function formatIsoDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return `${months[m - 1]} ${d}, ${y}`;
}

/** Fields the user supplies on the page. */
export interface AcceptanceForm {
  accepted: boolean;
  legalName: string;
  /** Base64 PNG data URL from the signature canvas, or '' if not signed. */
  signature: string;
  date: string;
}

/**
 * Assemble the exact input payload that would be sent to the
 * `TermsAndConditionsAccept` mutation for a CAA acceptance.
 */
export function buildAcceptPayload(form: AcceptanceForm): TermsAndConditionsAcceptInput {
  return {
    acceptanceIndicator: form.accepted,
    associateID: ASSOCIATE.associateID,
    authorizationType: 'CAA',
    clientID: CLIENT.clientID,
    date: form.date,
    signature: form.signature,
  };
}

/** A mock reference id for the generated authorization, derived from the client. */
export function mockReferenceId(clientID: string): string {
  return `CAA-${clientID.replace(/\D/g, '').slice(-7)}`;
}
