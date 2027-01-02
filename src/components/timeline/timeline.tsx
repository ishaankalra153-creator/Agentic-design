import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './timeline.css';

export type TimelineProps = {
  /** Names the list. */
  label: string;
  items: { title: ReactNode; time: string; description?: ReactNode; icon?: ReactNode; state?: 'done' | 'current' | 'upcoming' }[];
  className?: string;
};

export function Timeline({ label, items, className }: TimelineProps) {
  return (
    <ol className={cx('ds-timeline', className)} aria-label={label}>
      {items.map((item, i) => (
        <li key={i} data-state={item.state ?? 'done'} aria-current={item.state === 'current' ? 'step' : undefined}>
          <span className="ds-timeline-mark" aria-hidden="true">{item.icon}</span>
          <div className="ds-timeline-body">
            <div className="ds-timeline-head"><span className="ds-text-label">{item.title}</span><span className="ds-timeline-time ds-text-meta">{item.time}</span></div>
            {item.description && <div className="ds-timeline-description ds-text-meta">{item.description}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}
