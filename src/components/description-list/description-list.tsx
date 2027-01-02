import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './description-list.css';

export type DescriptionListProps = {
  items: { term: string; value: ReactNode }[];
  /** `rows` puts the term beside the value; `grid` stacks them in columns. */
  layout?: 'rows' | 'grid';
  className?: string;
};

export function DescriptionList({ items, layout = 'rows', className }: DescriptionListProps) {
  return (
    <dl className={cx('ds-description-list ds-text-body', className)} data-layout={layout}>
      {items.map((item) => (
        <div key={item.term}><dt>{item.term}</dt><dd>{item.value}</dd></div>
      ))}
    </dl>
  );
}
