import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { CheckIcon, CloseIcon, MinusIcon, MoreIcon } from '../../utils/icons';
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
  /** Adds a remove button, for filters and tags the person can take away. */
  onRemove?: () => void;
};

/** A filled square with a glyph: readable at 12px, and the shape differs per status, not only the hue. */
const statusMark = (glyph: ReactNode) => <span className="ds-badge-status">{glyph}</span>;
const statusIcons: Record<string, ReactNode> = {
  success: statusMark(<CheckIcon />), warning: statusMark(<MinusIcon />), destructive: statusMark(<CloseIcon />), info: statusMark(<MoreIcon />),
};

export function Badge({ variant = 'neutral', appearance = 'subtle', size = 'md', icon, dot = false, loading, onRemove, className, children, ...props }: BadgeProps) {
  // A solid badge is already loud, and a dot already marks the state: neither needs a glyph too.
  const fallback = appearance === 'solid' || dot || size === 'inline' ? null : statusIcons[variant];
  const mark = loading ? <Spinner /> : icon === undefined ? fallback : icon;
  const bare = children === undefined || children === null || children === false;
  return (
    <span {...props} data-variant={variant} data-appearance={appearance} data-size={size} data-icon-only={bare || undefined} role={bare && props['aria-label'] ? 'img' : props.role} className={cx('ds-badge', className)}>
      {dot && !mark && <span className="ds-badge-dot" aria-hidden="true" />}
      {mark && <span className="ds-badge-icon" aria-hidden="true">{mark}</span>}
      {!bare && <span className="ds-badge-label">{children}</span>}
      {onRemove && (
        <button type="button" className="ds-badge-remove ds-focusable" aria-label={typeof children === 'string' ? `Remove ${children}` : 'Remove'} onClick={onRemove}>
          <CloseIcon />
        </button>
      )}
    </span>
  );
}
