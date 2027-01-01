import { Slider as BaseSlider } from '@base-ui/react/slider';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './slider.css';

export type SliderProps = {
  label: ReactNode;
  /** A number, or `[from, to]` for a range with two thumbs. */
  value?: number | number[];
  defaultValue?: number | number[];
  onValueChange?: (value: number & number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Number formatting for the value shown beside the label. */
  format?: Intl.NumberFormatOptions;
  showValue?: boolean;
  disabled?: boolean;
  name?: string;
  className?: string;
};

export function Slider({ label, value, defaultValue = 0, onValueChange, min = 0, max = 100, step = 1, format, showValue = true, disabled, name, className }: SliderProps) {
  return (
    <BaseSlider.Root
      className={cx('ds-slider', className)}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={(next) => onValueChange?.(next as number & number[])}
      min={min}
      max={max}
      step={step}
      format={format}
      disabled={disabled}
      name={name}
      thumbAlignment="edge"
    >
      <div className="ds-slider-header ds-text-label">
        <BaseSlider.Label>{label}</BaseSlider.Label>
        {showValue && <BaseSlider.Value className="ds-slider-value" />}
      </div>
      <BaseSlider.Control className="ds-slider-control">
        <BaseSlider.Track className="ds-slider-track">
          <BaseSlider.Indicator className="ds-slider-fill" />
          {Array.isArray(value ?? defaultValue)
            ? [0, 1].map((i) => <BaseSlider.Thumb key={i} index={i} className="ds-slider-thumb" aria-label={i === 0 ? 'Minimum' : 'Maximum'} />)
            : <BaseSlider.Thumb className="ds-slider-thumb" />}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
