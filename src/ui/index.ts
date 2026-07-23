/**
 * Local portal-styled ui library (Task 3, portal-reskin v2).
 *
 * Drop-in replacement for `@1800a/portal-ui`: every name and prop type that package
 * exports is re-exported here with an identical contract, so Task 4 can swap the
 * import path with zero JSX edits. `Chip`/`Dialog` are the v2 component names;
 * `Pill`/`Modal` are the portal-ui compatibility aliases (same components).
 *
 * ui.css is imported by src/main.tsx (not here) so the bundle's cascade order
 * is deterministic: tokens.css → ui.css → app.css. app.css may then override
 * pui2-* rules (e.g. the print block) with plain equal-specificity selectors.
 */

export { Button, IconButton } from './Button';
export type { ButtonProps, ButtonVariant, IconButtonProps } from './Button';
export { Card } from './Card';
export type { CardProps } from './Card';
export { KpiCard } from './KpiCard';
export type { KpiCardProps } from './KpiCard';
export { Chip, Pill } from './Chip';
export type { ChipProps, PillProps, PillTone } from './Chip';
export { Tabs } from './Tabs';
export type { TabItem, TabsProps } from './Tabs';
export { Dialog, Modal } from './Dialog';
export type { DialogProps, ModalProps } from './Dialog';
export { Field } from './Field';
export type { FieldProps } from './Field';
export { Input } from './Input';
export type { InputProps } from './Input';
export { Select } from './Select';
export type { SelectProps } from './Select';
export { Textarea } from './Textarea';
export type { TextareaProps } from './Textarea';
export { Spinner } from './Spinner';
export type { SpinnerProps } from './Spinner';
export { Avatar } from './Avatar';
export type { AvatarProps } from './Avatar';
export { EmptyState } from './EmptyState';
export type { EmptyStateProps } from './EmptyState';
