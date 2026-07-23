import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Apply the error border treatment. */
  error?: boolean;
}

/**
 * Multi-line text input, vertically resizable. Pair with `Field` for a label and hint.
 * Setting `error` applies the error border and marks the control `aria-invalid`.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { error = false, className = '', ...rest },
  ref,
) {
  const cls = ['pui2-textarea', error && 'pui2-textarea--error', className]
    .filter(Boolean)
    .join(' ');
  return <textarea ref={ref} className={cls} aria-invalid={error || undefined} {...rest} />;
});
