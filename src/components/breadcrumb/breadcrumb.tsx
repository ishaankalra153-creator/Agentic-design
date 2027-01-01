import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { ChevronIcon } from '../../utils/icons';
import { Menu } from '../menu';
import './breadcrumb.css';

export type BreadcrumbItem = { label: string; href?: string };

export type BreadcrumbProps = {
  /** From the root to the current page. The last one is current. */
  items: BreadcrumbItem[];
  /** Above this many, middle items collapse into a menu. */
  maxItems?: number;
  /** Render links with your router. */
  renderLink?: (item: BreadcrumbItem & { href: string }, className: string) => ReactNode;
  /** Called when a collapsed item is chosen. Defaults to setting the location. */
  onNavigate?: (href: string) => void;
  /** Accessible name. Change it when a page shows more than one trail. */
  label?: string;
  className?: string;
};

export function Breadcrumb({ items, maxItems = 4, renderLink, onNavigate = (href) => window.location.assign(href), className, label = 'Breadcrumb' }: BreadcrumbProps) {
  const collapse = items.length > maxItems;
  const hidden = collapse ? items.slice(1, items.length - (maxItems - 2)) : [];
  const shown: (BreadcrumbItem | null)[] = collapse ? [items[0]!, null, ...items.slice(items.length - (maxItems - 2))] : items;
  const linkClass = 'ds-crumb ds-focusable';
  return (
    <nav aria-label={label} className={cx('ds-breadcrumb ds-text-body', className)}>
      <ol>
        {shown.map((item, i) => {
          const last = i === shown.length - 1;
          return (
            <li key={item?.label ?? 'more'}>
              {item === null ? (
                <Menu
                  trigger={<button type="button" className={linkClass} aria-label={`Show ${hidden.length} more`}>…</button>}
                  groups={[hidden.map((h) => ({ label: h.label, disabled: !h.href, onSelect: () => h.href && onNavigate(h.href) }))]}
                />
              ) : last || !item.href ? (
                <span className="ds-crumb" aria-current={last ? 'page' : undefined}>{item.label}</span>
              ) : renderLink ? (
                renderLink(item as BreadcrumbItem & { href: string }, linkClass)
              ) : (
                <a className={linkClass} href={item.href}>{item.label}</a>
              )}
              {!last && <ChevronIcon />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
