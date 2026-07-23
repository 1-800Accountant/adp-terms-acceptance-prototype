import React from 'react';

export interface SpinnerProps {
  /**
   * Diameter in pixels.
   * @default 20
   */
  size?: number;
}

/**
 * An indeterminate loading spinner in the portal's teal. Inline by default; wrap in a
 * centered container for full-panel loading.
 */
export function Spinner({ size = 20 }: SpinnerProps) {
  const style: React.CSSProperties = {
    width: size,
    height: size,
    borderWidth: Math.max(2, Math.round(size / 10)),
  };
  return <span className="pui2-spinner" style={style} role="status" aria-label="Loading" />;
}
