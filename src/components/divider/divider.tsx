import { Separator } from '@base-ui/react/separator';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './divider.css';

export type DividerProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  orientation?: 'horizontal' | 'vertical';
  /** Short text in the line, such as "or". Horizontal only. */
  label?: ReactNode;
  /** Where the label sits. */
  align?: 'start' | 'center' | 'end';
  variant?: 'solid' | 'dashed';
};

export function Divider({ orientation = 'horizontal', label, align = 'center', variant = 'solid', className, ...props }: DividerProps) {
  const shared = { ...props, className: cx('ds-divider', className), 'data-variant': variant };
  if (label != null && orientation === 'horizontal') {
    // A labelled divider is text with decorative lines: a separator role would hide the text.
    return <div {...shared} data-orientation="horizontal" data-labelled="" data-align={align}><span className="ds-divider-label ds-text-caption">{label}</span></div>;
  }
  return <Separator {...shared} orientation={orientation} />;
}
