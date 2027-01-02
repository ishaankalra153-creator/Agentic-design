import { useState, type MouseEvent, type ReactNode } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { cx } from '../../utils/cx';
import { BackIcon, CheckIcon, ChevronIcon, ChevronRightIcon, MinusIcon, SortIcon } from '../../utils/icons';
import { Skeleton } from '../skeleton';
import '../checkbox/checkbox.css';
import './table.css';

export type TableColumn<Row> = {
  key: string;
  header: string;
  /** Keep the header for screen readers only, for columns such as row actions. */
  hideHeader?: boolean;
  /** Cell content. Defaults to `row[key]`. */
  render?: (row: Row) => ReactNode;
  /** Makes the column sortable by this value. */
  sortValue?: (row: Row) => string | number;
  align?: 'start' | 'end';
  /** A CSS width, for columns that should not share the spare space. */
  width?: string;
  /** A summary under the rows, such as a total. */
  footer?: ReactNode;
};

export type TableSort = { key: string; direction: 'asc' | 'desc' };

export type TableProps<Row> = {
  /** Names the table for screen readers. */
  caption: string;
  columns: TableColumn<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  sort?: TableSort | null;
  defaultSort?: TableSort | null;
  onSortChange?: (sort: TableSort) => void;
  /** Adds a checkbox column. */
  selectable?: boolean;
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (keys: string[]) => void;
  /** Shows placeholder rows and marks the table busy. */
  loading?: boolean;
  /** Shown when there are no rows. */
  empty?: ReactNode;
  density?: 'comfortable' | 'compact';
  /** Splits the rows into pages of this size, with a pager under the sheet. */
  pageSize?: number;
  /** Numbers the rows, continuing across pages. */
  indexColumn?: boolean;
  /** Makes rows open something. Adds a trailing chevron button for keyboard and screen reader users. */
  onRowClick?: (row: Row) => void;
  /** Child rows, which the row can expand to show. */
  getSubRows?: (row: Row) => Row[] | undefined;
  /** Keys of the rows that start expanded. */
  defaultExpanded?: string[];
  /** Filters and actions, above the header on the same tray. */
  toolbar?: ReactNode;
  className?: string;
};

function Check({ label, checked, indeterminate, onChange }: { label: string; checked: boolean; indeterminate?: boolean; onChange: (next: boolean) => void }) {
  return (
    <BaseCheckbox.Root className="ds-checkbox ds-focusable" aria-label={label} checked={checked} indeterminate={indeterminate} onCheckedChange={onChange}>
      <BaseCheckbox.Indicator className="ds-checkbox-indicator">{indeterminate ? <MinusIcon /> : <CheckIcon />}</BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}

export function Table<Row>({ caption, columns, rows, rowKey, sort, defaultSort = null, onSortChange, selectable, selected, defaultSelected = [], onSelectedChange, loading, empty = 'Nothing to show', density = 'comfortable', pageSize, indexColumn, onRowClick, getSubRows, defaultExpanded = [], toolbar, className }: TableProps<Row>) {
  const [innerSort, setInnerSort] = useState(defaultSort);
  const [innerSelected, setInnerSelected] = useState(defaultSelected);
  const order = sort !== undefined ? sort : innerSort;
  const chosen = selected ?? innerSelected;
  const column = columns.find((c) => c.key === order?.key);
  // Controlled sort means the caller (usually a server) has already ordered the rows.
  const shown = sort === undefined && column?.sortValue
    ? [...rows].sort((a, b) => {
        const [x, y] = [column.sortValue!(a), column.sortValue!(b)];
        const result = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
        return order!.direction === 'asc' ? result : -result;
      })
    : rows;
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(defaultExpanded);
  const pages = pageSize ? Math.max(1, Math.ceil(shown.length / pageSize)) : 1;
  const at = Math.min(page, pages - 1);
  const onPage = pageSize ? shown.slice(at * pageSize, (at + 1) * pageSize) : shown;
  // Flatten the open branches, remembering how deep each row sits.
  const flat: { row: Row; depth: number; children?: Row[] }[] = [];
  const walk = (list: Row[], depth: number) => list.forEach((row) => {
    const children = getSubRows?.(row);
    flat.push({ row, depth, children });
    if (children?.length && open.includes(rowKey(row))) walk(children, depth + 1);
  });
  walk(onPage, 0);
  const keys = flat.map((f) => rowKey(f.row));
  const all = keys.length > 0 && keys.every((k) => chosen.includes(k));
  const some = !all && keys.some((k) => chosen.includes(k));
  const select = (next: string[]) => { setInnerSelected(next); onSelectedChange?.(next); };
  const toggleSort = (key: string) => {
    const next: TableSort = { key, direction: order?.key === key && order.direction === 'asc' ? 'desc' : 'asc' };
    setInnerSort(next);
    onSortChange?.(next);
  };
  const span = columns.length + (selectable ? 1 : 0) + (indexColumn ? 1 : 0) + (onRowClick ? 1 : 0);
  const rowClick = (row: Row) => (event: MouseEvent) => {
    // A control inside the row keeps its own click.
    if ((event.target as Element).closest('button, a, input, label, [role="checkbox"]') || window.getSelection()?.toString()) return;
    onRowClick?.(row);
  };
  const footed = columns.some((c) => c.footer !== undefined);
  return (
    <div className={cx('ds-table-tray', className)}>
      {toolbar && <div className="ds-table-toolbar">{toolbar}</div>}
      <div className="ds-table-scroll ds-focusable" role="region" aria-label={`${caption}, scrollable`} tabIndex={0}>
        <table className="ds-table ds-text-body" data-density={density} aria-busy={loading || undefined}>
          <caption className="ds-table-caption">{caption}</caption>
          <thead>
            <tr>
              {selectable && (
                <th className="ds-table-check"><Check label="Select all rows" checked={all} indeterminate={some} onChange={(on) => select(on ? [...new Set([...chosen, ...keys])] : chosen.filter((k) => !keys.includes(k)))} /></th>
              )}
              {indexColumn && <th scope="col" className="ds-table-index"><span aria-hidden="true">#</span><span className="ds-table-hidden">Row number</span></th>}
              {columns.map((c) => (
                <th key={c.key} scope="col" data-align={c.align} style={{ width: c.width }} aria-sort={order?.key === c.key ? (order.direction === 'asc' ? 'ascending' : 'descending') : undefined}>
                  {c.sortValue ? (
                    <button type="button" className="ds-table-sort ds-focusable" onClick={() => toggleSort(c.key)} data-direction={order?.key === c.key ? order.direction : undefined}>
                      {c.header}
                      {order?.key === c.key ? <ChevronIcon /> : <SortIcon />}
                    </button>
                  ) : c.hideHeader ? <span className="ds-table-hidden">{c.header}</span> : c.header}
                </th>
              ))}
              {onRowClick && <th className="ds-table-open"><span className="ds-table-hidden">Open</span></th>}
            </tr>
          </thead>
          <tbody>
            {loading && Array.from({ length: pageSize ?? 4 }, (_, i) => (
              <tr key={i}>
                {Array.from({ length: span }, (_, j) => <td key={j}><Skeleton width={j === 0 && selectable ? '1rem' : `${[72, 56, 64, 48][(i + j) % 4]}%`} /></td>)}
              </tr>
            ))}
            {!loading && shown.length === 0 && <tr data-empty><td colSpan={span}>{empty}</td></tr>}
            {!loading && flat.map(({ row, depth, children }, i) => {
              const key = rowKey(row);
              const on = chosen.includes(key);
              const expanded = open.includes(key);
              return (
                <tr key={key} data-selected={(selectable && on) || undefined} data-clickable={onRowClick ? '' : undefined} data-depth={depth || undefined} onClick={onRowClick ? rowClick(row) : undefined}>
                  {selectable && <td className="ds-table-check"><Check label={`Select row ${key}`} checked={on} onChange={(next) => select(next ? [...chosen, key] : chosen.filter((k) => k !== key))} /></td>}
                  {indexColumn && <td className="ds-table-index">{at * (pageSize ?? 0) + i + 1}</td>}
                  {columns.map((c, j) => {
                    const content = c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? '');
                    return (
                      <td key={c.key} data-align={c.align}>
                        {j === 0 && getSubRows ? (
                          <span className="ds-table-tree" style={{ paddingInlineStart: `calc(${depth} * var(--ds-space-gap-xl))` }}>
                            {children?.length ? (
                              <button type="button" className="ds-table-expand ds-focusable" aria-expanded={expanded} aria-label={`${expanded ? 'Collapse' : 'Expand'} ${key}`} onClick={() => setOpen(expanded ? open.filter((k) => k !== key) : [...open, key])}><ChevronRightIcon /></button>
                            ) : <span className="ds-table-expand" aria-hidden="true" />}
                            {content}
                          </span>
                        ) : content}
                      </td>
                    );
                  })}
                  {onRowClick && <td className="ds-table-open"><button type="button" className="ds-table-expand ds-focusable" aria-label={`Open ${key}`} onClick={() => onRowClick(row)}><ChevronRightIcon /></button></td>}
                </tr>
              );
            })}
          </tbody>
          {footed && !loading && shown.length > 0 && (
            <tfoot>
              <tr>
                {selectable && <td />}
                {indexColumn && <td />}
                {columns.map((c) => <td key={c.key} data-align={c.align}>{c.footer}</td>)}
                {onRowClick && <td />}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {pageSize && !loading && shown.length > 0 && (
        <nav className="ds-table-pager" aria-label={`${caption} pages`}>
          <span aria-live="polite">{at * pageSize + 1}–{at * pageSize + onPage.length} of {shown.length}</span>
          <span className="ds-table-pager-end">
            <button type="button" className="ds-table-page ds-focusable" aria-label="Previous page" disabled={at === 0} onClick={() => setPage(at - 1)}><BackIcon /></button>
            <span>{at + 1} / {pages}</span>
            <button type="button" className="ds-table-page ds-focusable" aria-label="Next page" disabled={at >= pages - 1} onClick={() => setPage(at + 1)}><ChevronRightIcon /></button>
          </span>
        </nav>
      )}
    </div>
  );
}
