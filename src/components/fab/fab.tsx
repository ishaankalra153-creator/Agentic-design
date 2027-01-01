import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './fab.css';

export type FabProps = Omit<ComponentPropsWithoutRef<'button'>, 'children'> & {
  icon: ReactNode;
  /** Accessible name, and the visible text when `extended`. */
  label: string;
  /** Shows the label beside the icon. */
  extended?: boolean;
  size?: 'md' | 'lg';
};

/** Android only: the one main action of a screen. */
export function Fab({ icon, label, extended = false, size = 'md', className, ...props }: FabProps) {
  return (
    <button type="button" {...props} className={cx('ds-fab ds-focusable ds-text-label', className)} data-size={size} data-extended={extended || undefined} aria-label={extended ? undefined : label}>
      <span aria-hidden="true" className="ds-fab-icon">{icon}</span>
      {extended && label}
    </button>
  );
}
