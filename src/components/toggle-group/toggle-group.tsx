import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup as Base } from '@base-ui/react/toggle-group';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './toggle-group.css';

export type ToggleOption = {
  value: string;
  label: string;
  /** 16px decorative icon. */
  icon?: ReactNode;
  /** Show only the icon; `label` becomes the accessible name. */
  iconOnly?: boolean;
  disabled?: boolean;
};

export type ToggleGroupProps = {
  options: ToggleOption[];
  /** Pressed values, always an array. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Allow several pressed at once. */
  multiple?: boolean;
  size?: 'sm' | 'md';
  /** `chips` are separate rounded choices, for filters and categories. `joined` is one bar, for view settings. */
  variant?: 'joined' | 'chips';
  disabled?: boolean;
  className?: string;
  /** Accessible name for the group. */
  'aria-label': string;
};

export function ToggleGroup({ options, size = 'md', variant = 'joined', className, onValueChange, ...props }: ToggleGroupProps) {
  return (
    <Base {...props} className={cx('ds-toggle-group', className)} data-size={size} data-variant={variant} onValueChange={(next) => onValueChange?.(next as string[])}>
      {options.map((o) => (
        <Toggle key={o.value} value={o.value} disabled={o.disabled} className="ds-toggle ds-focusable ds-text-label" aria-label={o.iconOnly ? o.label : undefined}>
          {o.icon}
          {!o.iconOnly && o.label}
        </Toggle>
      ))}
    </Base>
  );
}
