import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './badge.css';

export type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  /** Colour carries meaning; keep the text meaningful on its own. */
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'destructive';
  /** `subtle` for most statuses, `outline` for categories, `solid` for the one thing that must be seen. */
  appearance?: 'subtle' | 'outline' | 'solid';
  /** `sm` for table cells and dense lists. */
  size?: 'sm' | 'md';
  /** 16px decorative icon before the label. Use instead of `dot`, not with it. */
  icon?: ReactNode;
  /** Shows a status dot before the label. */
  dot?: boolean;
};

export function Badge({ variant = 'neutral', appearance = 'subtle', size = 'md', icon, dot = false, className, children, ...props }: BadgeProps) {
  return (
    <span {...props} data-variant={variant} data-appearance={appearance} data-size={size} className={cx('ds-badge', className)}>
      {dot && <span className="ds-badge-dot" aria-hidden="true" />}
      {icon && <span className="ds-badge-icon" aria-hidden="true">{icon}</span>}
      <span className="ds-badge-label">{children}</span>
    </span>
  );
}
