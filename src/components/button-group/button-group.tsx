import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../utils/cx';
import './button-group.css';

export type ButtonGroupProps = ComponentPropsWithoutRef<'div'> & {
  /** Names the set, such as "Text alignment". */
  label: string;
};

/** Joins related buttons into one control. Use one variant and size for every button in it. */
export function ButtonGroup({ label, className, ...props }: ButtonGroupProps) {
  return <div {...props} role="group" aria-label={label} className={cx('ds-button-group', className)} />;
}
