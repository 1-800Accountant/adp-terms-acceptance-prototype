import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Use the larger 24px padding instead of the default 16px. */
  padded?: boolean;
}

/**
 * A white, rounded surface — the base container for portal content. Per the Figma
 * cards spec the surface is flat: 1px outline, no drop shadow.
 */
export function Card({ padded = false, className = '', children, ...rest }: CardProps) {
  const cls = ['pui2-card', padded && 'pui2-card--pad', className].filter(Boolean).join(' ');
  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
}
