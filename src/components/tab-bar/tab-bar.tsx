import { useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { usePlatform, type Platform } from '../../utils/platform';
import './tab-bar.css';

export type TabBarItem = {
  value: string;
  label: string;
  icon: ReactNode;
  /** Shown while this tab is current, such as the filled cut of `icon`. */
  activeIcon?: ReactNode;
  /** A count, or `true` for a plain dot. */
  badge?: number | boolean;
};

export type TabBarProps = {
  /** Three to five top-level destinations. */
  items: TabBarItem[];
  value?: string;
  /** Defaults to the first item. */
  defaultValue?: string;
  /** Called on every press, also on the current tab. */
  onValueChange?: (value: string) => void;
  /** Accessible name of the navigation landmark. */
  label?: string;
  platform?: Platform;
  /** Sits over the bottom of a positioned parent, so content scrolls behind it. Give the scroller bottom padding. */
  floating?: boolean;
  className?: string;
};

export function TabBar({ items, value, defaultValue = items[0]?.value, onValueChange, label = 'Main', platform, floating, className }: TabBarProps) {
  const os = usePlatform(platform);
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <nav aria-label={label} className={cx('ds-tab-bar ds-text-body', className)} data-platform={os} data-floating={floating || undefined}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          className="ds-tab-bar-item ds-focusable"
          aria-current={item.value === current ? 'page' : undefined}
          onClick={() => {
            setInner(item.value);
            onValueChange?.(item.value);
          }}
        >
          <span className="ds-tab-bar-icon">
            <span aria-hidden="true">{(item.value === current && item.activeIcon) || item.icon}</span>
            {item.badge !== undefined && item.badge !== false && item.badge !== 0 && (
              <span className="ds-tab-bar-badge" data-dot={item.badge === true || undefined}>
                {typeof item.badge === 'number' ? (item.badge > 99 ? '99+' : item.badge) : <span className="ds-tab-bar-hidden">New</span>}
              </span>
            )}
          </span>
          <span className="ds-tab-bar-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
