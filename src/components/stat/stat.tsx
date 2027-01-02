import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { TrendDownIcon, TrendUpIcon } from '../../utils/icons';
import './stat.css';

export type StatProps = {
  label: ReactNode;
  value: ReactNode;
  /** The change, in words: "12% on last week". */
  change?: string;
  direction?: 'up' | 'down';
  /** Whether the change is good news. Direction alone does not say. */
  tone?: 'neutral' | 'good' | 'bad';
};

export type StatGroupProps = { children: ReactNode; className?: string };

/** Lays stats out as one strip divided by hairlines. */
export function StatGroup({ children, className }: StatGroupProps) {
  return <dl className={cx('ds-stat-group', className)}>{children}</dl>;
}

/** Use inside `StatGroup`. */
export function Stat({ label, value, change, direction, tone = 'neutral' }: StatProps) {
  return (
    <div className="ds-stat">
      <dt className="ds-text-meta">{label}</dt>
      <dd className="ds-stat-value ds-text-heading-lg">{value}</dd>
      {change && (
        <dd className="ds-stat-change ds-text-meta" data-tone={tone}>
          {direction === 'up' && <TrendUpIcon />}{direction === 'down' && <TrendDownIcon />}{change}
        </dd>
      )}
    </div>
  );
}
