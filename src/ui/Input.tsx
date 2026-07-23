import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Render the compact 32px-tall size. */
  small?: boolean;
  /** Apply the error border treatment. */
  error?: boolean;
}

/**
 * Single-line text input. Pair with `Field` for a label, hint, and error message.
 * Setting `error` applies the error border and marks the control `aria-invalid`
 * (improvement over portal-ui, flagged in the v1 reviews).
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { small = false, error = false, className = '', ...rest },
  ref,
) {
  const cls = ['pui2-input', small && 'pui2-input--sm', error && 'pui2-input--error', className]
    .filter(Boolean)
    .join(' ');
  return <input ref={ref} className={cls} aria-invalid={error || undefined} {...rest} />;
});
