import React from 'react';

export interface TabItem {
  /** Stable identifier for the tab. */
  id: string;
  /** Visible label. */
  label: React.ReactNode;
}

export interface TabsProps {
  /** The tabs to render. */
  items: TabItem[];
  /** `id` of the currently active tab. */
  value: string;
  /** Called with the tab `id` when a tab is clicked. */
  onChange?: (id: string) => void;
}

/**
 * Underlined horizontal tab bar. The active tab is marked with the teal underline.
 * Controlled via `value` / `onChange`.
 */
export function Tabs({ items, value, onChange }: TabsProps) {
  return (
    <div className="pui2-tabs" role="tablist">
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={active ? 'pui2-tab pui2-tab--active' : 'pui2-tab'}
            onClick={() => onChange?.(item.id)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
