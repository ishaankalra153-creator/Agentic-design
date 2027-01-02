import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../utils/cx';
import './spinner.css';

export type SpinnerProps = ComponentPropsWithoutRef<'span'> & {
  /** `sm` sits in buttons and badges, `lg` stands alone over a region. */
  size?: 'sm' | 'md' | 'lg';
  /** Names the wait for screen readers. Leave out when text beside it already says it. */
  label?: string;
};

export function Spinner({ size = 'sm', label, className, ...props }: SpinnerProps) {
  return <span {...props} data-size={size} role={label ? 'status' : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cx('ds-spinner', className)} />;
}
