import { Toggle } from '@base-ui/react/toggle';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { CheckIcon, CloseIcon } from '../../utils/icons';
import './filter-chip.css';

export type FilterChipProps = {
  /** The value shown, such as "Open" or "Wifi". */
  label: string;
  /** What is being filtered, such as "Status". Shown before the value on an applied chip. */
  field?: string;
  /** 16px decorative icon. On a selectable chip the check mark takes its place while selected. */
  icon?: ReactNode;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Turns the chip into an applied filter with its own remove button. */
  onRemove?: () => void;
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
};

export function FilterChip({ label, field, icon, selected, defaultSelected, onSelectedChange, onRemove, size = 'md', disabled, className }: FilterChipProps) {
  if (onRemove) {
    return (
      <span className={cx('ds-filter-chip ds-text-label', className)} data-applied="" data-size={size}>
        {icon}
        {field && <span className="ds-filter-chip-field">{field}</span>}
        <span className="ds-filter-chip-value">{label}</span>
        <button type="button" className="ds-filter-chip-remove ds-focusable" disabled={disabled} aria-label={`Remove filter: ${field ? `${field} ${label}` : label}`} onClick={onRemove}>
          <CloseIcon />
        </button>
      </span>
    );
  }
  return (
    <Toggle className={cx('ds-filter-chip ds-focusable ds-text-label', className)} data-size={size} pressed={selected} defaultPressed={defaultSelected} onPressedChange={(next) => onSelectedChange?.(next)} disabled={disabled}>
      {/* Both marks share one slot, so selecting does not move the label when there is an icon. */}
      <span className="ds-filter-chip-mark" data-icon={icon ? '' : undefined} aria-hidden="true">
        <span className="ds-filter-chip-check"><CheckIcon /></span>
        {icon && <span className="ds-filter-chip-icon">{icon}</span>}
      </span>
      <span className="ds-filter-chip-value">{label}</span>
    </Toggle>
  );
}

export type FilterChipGroupProps = {
  children: ReactNode;
  /** `scroll` keeps one row that scrolls sideways, for phones. */
  overflow?: 'wrap' | 'scroll';
  /** Names the group, such as "Amenities". */
  'aria-label': string;
  className?: string;
};

export function FilterChipGroup({ children, overflow = 'wrap', className, ...props }: FilterChipGroupProps) {
  return <div role="group" {...props} className={cx('ds-filter-chip-group', className)} data-overflow={overflow}>{children}</div>;
}
