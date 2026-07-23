import { useMemo, useRef, useState } from 'react';
import { Button, Card, Chip, Field, Input } from '../ui';
import { SignaturePad } from './SignaturePad';
import { PayloadPeek } from './PayloadPeek';
import { SuccessPanel } from './SuccessPanel';
import {
  ASSOCIATE,
  BANK_ACCOUNT,
  CAA_TERMS,
  CLIENT,
  buildAcceptPayload,
  formatIsoDate,
  todayIso,
  type TermsAndConditionsAcceptInput,
} from '../domain/adp';

/** Result of a successful acceptance, held so the success panel can render it. */
export interface AcceptResult {
  payload: TermsAndConditionsAcceptInput;
  acceptedAt: string;
}

export function AuthorizeCaa() {
  const [signature, setSignature] = useState('');
  const [legalName, setLegalName] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [scrolledToEnd, setScrolledToEnd] = useState(false);
  const [result, setResult] = useState<AcceptResult | null>(null);

  const date = useMemo(() => todayIso(), []);
  const termsRef = useRef<HTMLDivElement | null>(null);

  const payload = useMemo(
    () => buildAcceptPayload({ accepted, legalName, signature, date }),
    [accepted, legalName, signature, date],
  );

  // What's still required, in the order it appears on the page.
  const remaining: string[] = [
    !scrolledToEnd && 'Scroll through the authorization terms',
    signature === '' && 'Draw your signature',
    legalName.trim() === '' && 'Enter your legal name',
    !accepted && 'Check the agreement box',
  ].filter(Boolean) as string[];
  const canSubmit = remaining.length === 0;

  const onTermsScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    // Consider "read" when within 24px of the bottom.
    if (el.scrollHeight - el.scrollTop - el.clientHeight <= 24) {
      setScrolledToEnd(true);
    }
  };

  const handleAccept = () => {
    if (!canSubmit) return;
    setResult({ payload, acceptedAt: new Date().toISOString() });
  };

  if (result) {
    return (
      <SuccessPanel
        result={result}
        legalName={legalName}
        onStartOver={() => {
          setResult(null);
          setSignature('');
          setLegalName('');
          setAccepted(false);
          setScrolledToEnd(false);
          termsRef.current?.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <div className="page">
      <div className="page__head">
        <p className="overline">Payroll setup</p>
        <h1 className="page__title">Authorize your bank account for payroll</h1>
        <p className="page__sub">
          Review and sign the authorization below so 1-800Accountant and ADP can debit your bank
          account for payroll and payroll taxes.
        </p>
      </div>

      {/* Account summary — the account the authorization applies to. */}
      <Card padded className="summary">
        <div className="summary__row">
          <div>
            <p className="summary__label">Business</p>
            <p className="summary__value">{CLIENT.businessName}</p>
            <p className="summary__meta">EIN {CLIENT.ein} · Client {CLIENT.clientID}</p>
          </div>
          <div>
            <p className="summary__label">Bank account</p>
            <p className="summary__value">
              {BANK_ACCOUNT.bankName} <span className="mono">••••{BANK_ACCOUNT.last4}</span>
            </p>
            <p className="summary__meta">
              {BANK_ACCOUNT.accountType} · {BANK_ACCOUNT.nickname}
            </p>
          </div>
        </div>
        <Chip tone="info">Client Account Authorization (CAA)</Chip>
      </Card>

      {/* Authorization terms — gated scroll. */}
      <Card padded>
        <div className="section__head">
          <h2 className="section__title">Authorization terms</h2>
          {scrolledToEnd ? (
            <Chip tone="success">Reviewed</Chip>
          ) : (
            <Chip tone="warning">Scroll to review</Chip>
          )}
        </div>
        <div className="terms" ref={termsRef} onScroll={onTermsScroll} tabIndex={0}>
          {CAA_TERMS.map((para, i) => (
            <p key={i} className={i === 0 ? 'terms__lead' : 'terms__para'}>
              {para}
            </p>
          ))}
        </div>
      </Card>

      {/* Signature block. */}
      <Card padded>
        <div className="section__head">
          <h2 className="section__title">Sign to authorize</h2>
        </div>

        <SignaturePad onChange={setSignature} ariaLabel="Draw your signature to authorize" />

        <div className="sign-grid">
          <Field
            label="Legal name"
            htmlFor="legalName"
            hint="Type your full legal name as the authorized signer."
          >
            <Input
              id="legalName"
              value={legalName}
              placeholder="e.g. Wade Hansen"
              autoComplete="name"
              onChange={(e) => setLegalName(e.target.value)}
            />
          </Field>
          <Field label="Date">
            <Input value={formatIsoDate(date)} readOnly aria-readonly="true" />
          </Field>
        </div>

        <label className="accept">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
          />
          <span>
            I have read and agree to the Client Account Authorization terms above, and I am an
            authorized signer on the account ending in {BANK_ACCOUNT.last4}.
          </span>
        </label>
      </Card>

      <PayloadPeek payload={payload} />

      {!canSubmit && (
        <div className="todo" role="status">
          <p className="todo__title">Before you can authorize</p>
          <ul className="todo__list">
            {remaining.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="actions">
        <Button
          variant="secondary"
          onClick={() => window.history.length > 1 && window.history.back()}
        >
          Cancel
        </Button>
        <Button variant="primary" onClick={handleAccept} disabled={!canSubmit}>
          Accept and authorize
        </Button>
      </div>
      <p className="actions__foot">
        Signing as {ASSOCIATE.fullName}, {ASSOCIATE.title}. Your acceptance is recorded with a
        timestamp and your electronic signature.
      </p>
    </div>
  );
}
