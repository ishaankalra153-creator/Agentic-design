import { Meter as Base } from '@base-ui/react/meter';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './meter.css';

export type MeterProps = {
  /** What is measured. */
  label: ReactNode;
  value: number;
  max?: number;
  /** Text beside the label, such as "8.2 of 10 GB". Percent by default. */
  valueText?: string;
  /** The fill turns to warning at this value, and to destructive at `max`. */
  warnAt?: number;
  className?: string;
};

export function Meter({ label, value, max = 100, valueText, warnAt, className }: MeterProps) {
  const tone = value >= max ? 'destructive' : warnAt !== undefined && value >= warnAt ? 'warning' : 'default';
  return (
    <Base.Root value={value} max={max} aria-valuetext={valueText} className={cx('ds-meter', className)} data-tone={tone}>
      <div className="ds-meter-head">
        <Base.Label className="ds-text-label">{label}</Base.Label>
        <span className="ds-meter-value ds-text-meta">{valueText ?? `${Math.round((value / max) * 100)}%`}</span>
      </div>
      <Base.Track className="ds-meter-track"><Base.Indicator className="ds-meter-indicator" /></Base.Track>
    </Base.Root>
  );
}
