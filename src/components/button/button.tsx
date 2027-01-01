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
};

export function Button({ variant = 'primary', size = 'md', loading = false, iconStart, iconEnd, disabled, className, children, ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      className={mergeClass('ds-button ds-focusable ds-text-label', className)}
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
    >
      {loading ? <span className="ds-button-spinner" aria-hidden="true" /> : iconStart}
      {children}
      {iconEnd}
    </BaseButton>
  );
}
