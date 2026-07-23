import { Button, Card, Chip } from '../ui';
import type { AcceptResult } from './AuthorizeCaa';
import { BANK_ACCOUNT, CLIENT, formatIsoDate, mockReferenceId } from '../domain/adp';

export interface SuccessPanelProps {
  result: AcceptResult;
  legalName: string;
  onStartOver: () => void;
}

/**
 * Confirmation shown after a successful acceptance. Reflects the mutation's CAA
 * event chaining: accepting with `authorizationType: "CAA"` generates a Client
 * Account Authorization document from the client's bank details, shown here with
 * a mock download link.
 */
export function SuccessPanel({ result, legalName, onStartOver }: SuccessPanelProps) {
  const { payload, acceptedAt } = result;
  const acceptedDate = new Date(acceptedAt);
  const reference = mockReferenceId(CLIENT.clientID);

  const timestamp = acceptedDate.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="page">
      <Card padded className="done">
        <div className="done__badge" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="done__title">Authorization complete</h1>
        <p className="done__sub">
          Thank you. Your Client Account Authorization has been recorded for{' '}
          {CLIENT.businessName}.
        </p>

        <dl className="done__grid">
          <div>
            <dt>Reference</dt>
            <dd className="mono">{reference}</dd>
          </div>
          <div>
            <dt>Authorization type</dt>
            <dd>{payload.authorizationType} — Client Account Authorization</dd>
          </div>
          <div>
            <dt>Accepted</dt>
            <dd>{timestamp}</dd>
          </div>
          <div>
            <dt>Effective date</dt>
            <dd>{formatIsoDate(payload.date)}</dd>
          </div>
          <div>
            <dt>Bank account</dt>
            <dd>
              {BANK_ACCOUNT.bankName} <span className="mono">••••{BANK_ACCOUNT.last4}</span>
            </dd>
          </div>
          <div>
            <dt>Signed by</dt>
            <dd>{legalName}</dd>
          </div>
        </dl>

        <div className="done__sig">
          <p className="done__label">Your signature</p>
          {payload.signature ? (
            <img className="done__sig-img" src={payload.signature} alt="Captured signature" />
          ) : (
            <span className="done__label">—</span>
          )}
        </div>

        {/* CAA event chaining: the generated authorization document. */}
        <div className="doc">
          <div className="doc__icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 2h8l4 4v16H6z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path d="M14 2v4h4" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="doc__body">
            <p className="doc__name">Client Account Authorization — {reference}.pdf</p>
            <p className="doc__meta">Generated from your acceptance · {timestamp}</p>
          </div>
          <div className="doc__actions">
            <Chip tone="success">Generated</Chip>
            <Button
              variant="text"
              small
              onClick={() =>
                alert('Prototype: the generated authorization PDF would download here.')
              }
            >
              Download authorization (PDF)
            </Button>
          </div>
        </div>

        <div className="done__foot">
          <Button variant="secondary" onClick={onStartOver}>
            Start over (demo)
          </Button>
        </div>
      </Card>
    </div>
  );
}
