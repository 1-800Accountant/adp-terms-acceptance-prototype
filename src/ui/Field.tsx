import React from 'react';

export interface FieldProps {
  /** Field label shown above the control. */
  label?: string;
  /** Helper text shown below the control. */
  hint?: string;
  /** Error message; when set, it replaces the hint and is styled as an error. */
  error?: string;
  /** `id` of the control this label points at. */
  htmlFor?: string;
  /** The form control (Input, Select, Textarea, …). */
  children: React.ReactNode;
}

/**
 * Form field wrapper: stacks a label, a control, and a hint or error message with the
 * portal's spacing. Wrap any `Input`, `Select`, or `Textarea`.
 *
 * Improvement over portal-ui (flagged in the v1 reviews): when `htmlFor` is set and a
 * hint or error is shown, the message gets an id and a single element child is cloned
 * with a matching `aria-describedby`.
 */
export function Field({ label, hint, error, htmlFor, children }: FieldProps) {
  const message = error || hint;
  const messageId = message && htmlFor ? `${htmlFor}-description` : undefined;

  let control = children;
  if (messageId && React.isValidElement(children)) {
    const props = children.props as { 'aria-describedby'?: string };
    control = React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
      'aria-describedby': [props['aria-describedby'], messageId].filter(Boolean).join(' '),
    });
  }

  return (
    <div className="pui2-field">
      {label && (
        <label className="pui2-field__label" htmlFor={htmlFor}>
          {label}
        </label>
      )}
      {control}
      {message && (
        <span
          id={messageId}
          className={error ? 'pui2-field__hint pui2-field__hint--error' : 'pui2-field__hint'}
        >
          {message}
        </span>
      )}
    </div>
  );
}
