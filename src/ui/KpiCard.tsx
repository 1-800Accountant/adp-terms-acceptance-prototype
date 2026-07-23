import React from 'react';

export interface KpiCardProps {
  /** Metric name, e.g. "Revenue (YTD)". */
  label: React.ReactNode;
  /**
   * The metric value, e.g. "$248,910". Rendered in Poppins semibold with tabular
   * numerals per the Figma dashboard frame (see the KPI note in ui.css).
   */
  value: React.ReactNode;
  /** Optional change indicator, e.g. "▲ 12.4% vs last year". */
  delta?: React.ReactNode;
  /**
   * Color of the delta text.
   * @default 'neutral'
   */
  deltaTone?: 'positive' | 'negative' | 'neutral';
}

/**
 * A single key-metric tile for dashboards: a small label, a large value, and an
 * optional colored delta. Lay several out in a grid for a KPI strip.
 */
export function KpiCard({ label, value, delta, deltaTone = 'neutral' }: KpiCardProps) {
  return (
    <div className="pui2-kpi">
      <div className="pui2-kpi__label">{label}</div>
      <div className="pui2-kpi__value">{value}</div>
      {delta != null && (
        <div className={`pui2-kpi__delta pui2-kpi__delta--${deltaTone}`}>{delta}</div>
      )}
    </div>
  );
}
