import { Progress as Base } from '@base-ui/react/progress';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './progress.css';

export type ProgressProps = {
  /** What is progressing. */
  label: ReactNode;
  /** Current amount, or `null` when the length is unknown. */
  value: number | null;
  max?: number;
  /** Show the value beside the label. Hidden while indeterminate. */
  showValue?: boolean;
  /** `Intl.NumberFormat` options. Percent of `max` by default. */
  format?: Intl.NumberFormatOptions;
  tone?: 'default' | 'success' | 'warning' | 'destructive';
  size?: 'sm' | 'md';
  className?: string;
};

export function Progress({ label, value, max = 100, showValue = true, format, tone = 'default', size = 'md', className }: ProgressProps) {
  return (
    <Base.Root value={value} max={max} format={format} className={cx('ds-progress', className)} data-tone={tone} data-size={size}>
      <div className="ds-progress-head">
        <Base.Label className="ds-text-label">{label}</Base.Label>
        {showValue && value !== null && <Base.Value className="ds-progress-value ds-text-body" />}
      </div>
      <Base.Track className="ds-progress-track">
        <Base.Indicator className="ds-progress-indicator" />
      </Base.Track>
    </Base.Root>
  );
}
