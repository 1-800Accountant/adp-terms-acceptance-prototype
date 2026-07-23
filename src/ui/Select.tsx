import React from 'react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Render the compact 32px-tall size. */
  small?: boolean;
  /** Apply the error border treatment. */
  error?: boolean;
}

/**
 * Native dropdown select with the portal's custom chevron. Pass `<option>` elements as
 * children. Pair with `Field` for a label. Setting `error` applies the error border and
 * marks the control `aria-invalid`.
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { small = false, error = false, className = '', children, ...rest },
  ref,
) {
  const cls = ['pui2-select', small && 'pui2-select--sm', error && 'pui2-select--error', className]
    .filter(Boolean)
    .join(' ');
  return (
    <select ref={ref} className={cls} aria-invalid={error || undefined} {...rest}>
      {children}
    </select>
  );
});
