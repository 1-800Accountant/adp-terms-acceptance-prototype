import React, { useEffect, useId, useRef } from 'react';

export interface ModalProps {
  /** Whether the modal is shown. Renders nothing when false. */
  open: boolean;
  /** Heading shown in the modal header. */
  title?: React.ReactNode;
  /** Called when the backdrop or close affordance is activated. */
  onClose?: () => void;
  /** Footer content, typically action buttons. */
  footer?: React.ReactNode;
  /** Use the wider 760px layout. */
  wide?: boolean;
  /** Modal body content. */
  children?: React.ReactNode;
}

/** Alias kept so `DialogProps` reads naturally alongside `Dialog`. */
export type DialogProps = ModalProps;

/**
 * A centered overlay dialog with scrim, header, scrollable body, and footer. Controlled
 * via `open`; render action buttons in `footer`. Clicking the scrim, pressing Escape, or
 * activating the close button calls `onClose`.
 *
 * Improvements over portal-ui (flagged in the v1 reviews): an explicit close button,
 * Escape-to-close, `aria-labelledby` wired to the title, focus moved into the dialog on
 * open (and restored on close), and background scroll locked while open.
 */
export function Dialog({ open, title, onClose, footer, wide = false, children }: DialogProps) {
  const titleId = useId();
  const surfaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    surfaceRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open || !onClose) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="pui2-dialog-backdrop" onClick={onClose}>
      <div
        ref={surfaceRef}
        tabIndex={-1}
        className={wide ? 'pui2-dialog pui2-dialog--wide' : 'pui2-dialog'}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pui2-dialog__head">
          {title && (
            <h2 className="pui2-dialog__title" id={titleId}>
              {title}
            </h2>
          )}
          {onClose && (
            <button
              type="button"
              className="pui2-dialog__close"
              aria-label="Close dialog"
              onClick={onClose}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
                <path
                  d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z"
                  fill="currentColor"
                />
              </svg>
            </button>
          )}
        </div>
        <div className="pui2-dialog__body">{children}</div>
        {footer && <div className="pui2-dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}

/** portal-ui compatibility alias: `Modal` is the same component as `Dialog`. */
export const Modal = Dialog;
