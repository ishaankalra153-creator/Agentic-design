import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../utils/cx';
import './kbd.css';

export type KbdProps = ComponentPropsWithoutRef<'kbd'> & {
  /** One entry per key, such as `['⌘', 'K']`. Or pass a single key as children. */
  keys?: string[];
};

export function Kbd({ keys, className, children, ...props }: KbdProps) {
  return (
    <kbd {...props} className={cx('ds-kbd', className)}>
      {keys ? keys.map((key) => <span key={key}>{key}</span>) : children}
    </kbd>
  );
}
