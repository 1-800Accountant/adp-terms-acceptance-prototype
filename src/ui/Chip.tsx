import React from 'react';

export type PillTone = 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'brand';

export interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Color treatment mapped to a status meaning.
   * @default 'neutral'
   */
  tone?: PillTone;
}

/** Alias kept so `ChipProps` reads naturally alongside `Chip`. */
export type ChipProps = PillProps;

/**
 * A small rounded status label / badge. Use `success`/`warning`/`error`/`info` to convey
 * state, `neutral` for tags, and `brand` for promotional accents.
 * Colors follow the Figma chips sheet (status chips: tinted fill + dark status text).
 */
export function Chip({ tone = 'neutral', className = '', children, ...rest }: ChipProps) {
  const cls = ['pui2-chip', `pui2-chip--${tone}`, className].filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      {children}
    </span>
  );
}

/** portal-ui compatibility alias: `Pill` is the same component as `Chip`. */
export const Pill = Chip;
