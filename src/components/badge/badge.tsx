import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { ErrorSolidIcon, InfoSolidIcon, SuccessSolidIcon, WarningSolidIcon } from '../../utils/icons';
import { Spinner } from '../spinner';
import './badge.css';

export type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  /** Status tones carry meaning and bring an icon. The named hues are for categories and carry none. */
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'destructive' | 'info' | 'violet' | 'sky' | 'teal' | 'plum' | 'crimson';
  /** `subtle` for most, `surface` for a neutral chip with a toned icon, `outline` for categories, `dashed` for drafts, `solid` for the one thing that must be seen. */
  appearance?: 'subtle' | 'surface' | 'outline' | 'dashed' | 'solid';
  /** `sm` for table cells and dense lists, `inline` inside a sentence. */
  size?: 'inline' | 'sm' | 'md';
  /** 16px decorative icon before the label. `null` removes the status icon. */
  icon?: ReactNode;
  /** Shows a status dot before the label. */
  dot?: boolean;
  /** Puts a spinner in the icon slot while the state is still being decided. */
  loading?: boolean;
};

const statusIcons: Record<string, ReactNode> = {
  success: <SuccessSolidIcon />, warning: <WarningSolidIcon />, destructive: <ErrorSolidIcon />, info: <InfoSolidIcon />,
};

export function Badge({ variant = 'neutral', appearance = 'subtle', size = 'md', icon, dot = false, loading, className, children, ...props }: BadgeProps) {
  // A solid badge is already loud, and a dot already marks the state: neither needs a glyph too.
  const fallback = appearance === 'solid' || dot || size === 'inline' ? null : statusIcons[variant];
  const mark = loading ? <Spinner /> : icon === undefined ? fallback : icon;
  const bare = children === undefined || children === null || children === false;
  return (
    <span {...props} data-variant={variant} data-appearance={appearance} data-size={size} data-icon-only={bare || undefined} role={bare && props['aria-label'] ? 'img' : props.role} className={cx('ds-badge', className)}>
      {dot && !mark && <span className="ds-badge-dot" aria-hidden="true" />}
      {mark && <span className="ds-badge-icon" aria-hidden="true">{mark}</span>}
      {!bare && <span className="ds-badge-label">{children}</span>}
    </span>
  );
}
