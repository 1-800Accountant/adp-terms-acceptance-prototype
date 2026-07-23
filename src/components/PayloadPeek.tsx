import { useState } from 'react';
import type { TermsAndConditionsAcceptInput } from '../domain/adp';

export interface PayloadPeekProps {
  payload: TermsAndConditionsAcceptInput;
}

/**
 * Collapsible developer view of the exact JSON that would be sent to ADP's
 * `TermsAndConditionsAccept` mutation. The base64 signature is truncated so the
 * shape stays readable. This panel is intentionally non-client-facing chrome —
 * it exists to tie the mock to the referenced API.
 */
export function PayloadPeek({ payload }: PayloadPeekProps) {
  const [open, setOpen] = useState(false);

  // Truncate the (potentially large) base64 signature for display only.
  const display = {
    ...payload,
    signature: payload.signature
      ? `${payload.signature.slice(0, 42)}… (${payload.signature.length} chars)`
      : '',
  };

  return (
    <div className="peek">
      <button
        type="button"
        className="peek__toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`peek__caret${open ? ' peek__caret--open' : ''}`} aria-hidden="true">
          ▸
        </span>
        Developer view — TermsAndConditionsAccept payload
      </button>
      {open && (
        <div className="peek__body">
          <div className="peek__meta">
            <code>mutation</code> TermsAndConditionsAccept($input: …) — this is the{' '}
            <code>$input</code> object built from the form.
          </div>
          <pre className="peek__code">{JSON.stringify(display, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
