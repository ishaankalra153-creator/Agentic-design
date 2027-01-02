import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './segmented-control.css';

export type SegmentedOption = { value: string; label: string; icon?: ReactNode; count?: number; disabled?: boolean };

export type SegmentedControlProps = {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: 'sm' | 'md';
  className?: string;
  /** Segments share the width of the container. */
  fullWidth?: boolean;
  /** Names the set of choices. */
  'aria-label': string;
};

export function SegmentedControl({ options, value, defaultValue = options[0]?.value, onValueChange, size = 'md', fullWidth, className, 'aria-label': ariaLabel }: SegmentedControlProps) {
  const [inner, setInner] = useState(defaultValue);
  const selected = value ?? inner;
  const index = options.findIndex((option) => option.value === selected);
  return (
    <RadioGroup
      className={cx('ds-segmented', className)}
      aria-label={ariaLabel}
      data-size={size}
      data-full={fullWidth || undefined}
      value={selected}
      onValueChange={(next) => {
        setInner(String(next));
        onValueChange?.(String(next));
      }}
      style={{ '--count': options.length, '--index': index } as CSSProperties}
    >
      {index >= 0 && <span className="ds-segmented-thumb" aria-hidden="true" />}
      {options.map((option) => (
        <Radio.Root key={option.value} value={option.value} disabled={option.disabled} className="ds-segmented-item ds-focusable ds-text-label">
          {option.icon}
          {option.label}
          {option.count !== undefined && <span className="ds-segmented-count">{option.count}</span>}
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
