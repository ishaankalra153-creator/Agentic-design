import { Button as BaseButton } from '@base-ui/react/button';
import type { ReactNode } from 'react';
import { mergeClass } from '../../utils/cx';
import { Kbd } from '../kbd';
import { Spinner } from '../spinner';
import './button.css';

export type ButtonProps = BaseButton.Props & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  /** Crossfades to a spinner, sets aria-busy and blocks presses. The width stays. */
  loading?: boolean;
  /** Icon before the label, 16px, decorative. */
  iconStart?: ReactNode;
  /** Icon after the label. */
  iconEnd?: ReactNode;
  /** A square button that shows only `iconStart`. Pass `aria-label`. */
  iconOnly?: boolean;
  /** Keys shown after the label, such as `['⌘', 'K']`. Visual only: bind them yourself. */
  shortcut?: string[];
  /** Fully rounded ends: for buttons that float over photos, and for chips. */
  round?: boolean;
  /** Fill the width of the container, for forms and narrow screens. */
  fullWidth?: boolean;
};

export function Button({ variant = 'primary', size = 'md', loading = false, iconStart, iconEnd, iconOnly = false, shortcut, round = false, fullWidth = false, disabled, className, children, ...props }: ButtonProps) {
  const content = (
    <>
      {iconStart}
      {typeof children === 'string' ? <span className="ds-button-label">{children}</span> : children}
      {iconEnd}
      {shortcut && <Kbd keys={shortcut} className="ds-button-shortcut" aria-hidden="true" />}
    </>
  );
  return (
    <BaseButton
      {...props}
      className={mergeClass('ds-button ds-focusable ds-text-label', className)}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      data-full={fullWidth || undefined}
      data-round={round || undefined}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
    >
      {/* Wrapped only while loading, so callers can still lay out the button's children. */}
      {loading ? <><span className="ds-button-content">{content}</span><Spinner className="ds-button-spinner" /></> : content}
    </BaseButton>
  );
}
