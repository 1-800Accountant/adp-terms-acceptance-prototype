import React from 'react';

export type ButtonVariant = 'primary' | 'teal' | 'secondary' | 'text' | 'danger';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual style. `primary` is the portal's solid blue contained button (orange is
   * reserved for VTO CTAs — see the mapping decision in ui.css); `teal` renders the
   * Figma secondary blue outline; `secondary` for outlined neutral actions; `text` for
   * tertiary links; `danger` for destructive actions.
   * @default 'primary'
   */
  variant?: ButtonVariant;
  /** Render the compact 32px-tall size. */
  small?: boolean;
}

/**
 * The primary action button for the Client Portal. `primary` renders the portal's solid
 * blue contained button (figma 1:4564; orange is VTO-only — see ui.css header); use
 * `teal`/`secondary`/`text` for lower-emphasis actions.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', small = false, className = '', children, type = 'button', ...rest },
  ref,
) {
  const cls = ['pui2-btn', `pui2-btn--${variant}`, small && 'pui2-btn--sm', className]
    .filter(Boolean)
    .join(' ');
  return (
    <button ref={ref} type={type} className={cls} {...rest}>
      {children}
    </button>
  );
});

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label, required because the button is icon-only. */
  'aria-label': string;
  /** Show a small notification dot in the top-right corner. */
  dot?: boolean;
}

/**
 * A borderless 36×36 square button for a single icon — toolbar and topbar actions
 * (search, notifications, overflow menus). Pass the icon as children.
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { dot = false, className = '', children, type = 'button', ...rest },
  ref,
) {
  const cls = ['pui2-icon-btn', className].filter(Boolean).join(' ');
  return (
    <button ref={ref} type={type} className={cls} {...rest}>
      {children}
      {dot && <span className="pui2-icon-btn__dot" />}
    </button>
  );
});
