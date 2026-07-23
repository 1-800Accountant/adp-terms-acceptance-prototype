import React from 'react';

export interface EmptyStateProps {
  /** Headline, e.g. "No documents yet". */
  title?: string;
  /** Supporting sentence below the title. */
  description?: React.ReactNode;
  /** Optional icon element shown above the title. */
  icon?: React.ReactNode;
  /** Optional action, typically a Button. */
  action?: React.ReactNode;
}

/**
 * Centered placeholder for empty lists, tables, and search results: optional icon, a
 * title, a description, and an optional call-to-action.
 */
export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="pui2-empty">
      {icon && <div className="pui2-empty__icon">{icon}</div>}
      {title && <div className="pui2-empty__title">{title}</div>}
      {description && <div className="pui2-empty__description">{description}</div>}
      {action && <div className="pui2-empty__action">{action}</div>}
    </div>
  );
}
