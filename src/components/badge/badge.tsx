import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../utils/cx';
import './badge.css';

export type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  /** Colour carries meaning; keep the text meaningful on its own. */
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'destructive';
  /** Shows a status dot before the label. */
  dot?: boolean;
};

export function Badge({ variant = 'neutral', dot = false, className, children, ...props }: BadgeProps) {
  return (
    <span {...props} data-variant={variant} className={cx('ds-badge', className)}>
      {dot && <span className="ds-badge-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
