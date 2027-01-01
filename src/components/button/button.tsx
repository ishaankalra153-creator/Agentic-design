import { Button as BaseButton } from '@base-ui/react/button';
import type { ReactNode } from 'react';
import { mergeClass } from '../../utils/cx';
import './button.css';

export type ButtonProps = BaseButton.Props & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  /** Shows a spinner, sets aria-busy and blocks presses. The label stays, so width does not jump. */
  loading?: boolean;
  /** Icon before the label, 16px, decorative. */
  iconStart?: ReactNode;
  /** Icon after the label. */
  iconEnd?: ReactNode;
  /** A square button that shows only `iconStart`. Pass `aria-label`. */
  iconOnly?: boolean;
  /** Fill the width of the container, for forms and narrow screens. */
  fullWidth?: boolean;
};

export function Button({ variant = 'primary', size = 'md', loading = false, iconStart, iconEnd, iconOnly = false, fullWidth = false, disabled, className, children, ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      className={mergeClass('ds-button ds-focusable ds-text-label', className)}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      data-full={fullWidth || undefined}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
    >
      {loading ? <span className="ds-button-spinner" aria-hidden="true" /> : iconStart}
      {typeof children === 'string' ? <span className="ds-button-label">{children}</span> : children}
      {iconEnd}
    </BaseButton>
  );
}
