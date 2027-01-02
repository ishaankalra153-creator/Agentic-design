import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './tabs.css';

export type TabItem = { value: string; label: string; content: ReactNode; icon?: ReactNode; count?: number; disabled?: boolean };

export type TabsProps = {
  items: TabItem[];
  /** `underline` for page sections, `segmented` for switching a view inside a panel. */
  variant?: 'underline' | 'segmented';
  /** Icon above the label, for browsing by category. */
  stacked?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  /** Accessible name for the tab list. */
  'aria-label': string;
};

export function Tabs({ items, variant = 'underline', stacked, value, defaultValue = items[0]?.value, onValueChange, className, 'aria-label': ariaLabel }: TabsProps) {
  return (
    <BaseTabs.Root
      className={cx('ds-tabs', className)}
      data-variant={variant}
      data-stacked={stacked || undefined}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={(next) => onValueChange?.(String(next))}
    >
      <BaseTabs.List className="ds-tabs-list" aria-label={ariaLabel}>
        {/* First in the DOM so the tabs paint above it without z-index. */}
        <BaseTabs.Indicator className="ds-tabs-indicator" />
        {items.map((item) => (
          <BaseTabs.Tab key={item.value} value={item.value} disabled={item.disabled} className="ds-tab ds-focusable ds-text-label">
            {item.icon}
            {item.label}
            {item.count !== undefined && <span className="ds-tab-count">{item.count}</span>}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      {items.map((item) => (
        <BaseTabs.Panel key={item.value} value={item.value} className="ds-tabs-panel ds-focusable ds-text-body">
          {item.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
}
