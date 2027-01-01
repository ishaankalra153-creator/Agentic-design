import { useState, type ReactNode } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { cx } from '../../utils/cx';
import { CheckIcon, ChevronIcon, MinusIcon } from '../../utils/icons';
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
  className?: string;
};

function Check({ label, checked, indeterminate, onChange }: { label: string; checked: boolean; indeterminate?: boolean; onChange: (next: boolean) => void }) {
  return (
    <BaseCheckbox.Root className="ds-checkbox ds-focusable" aria-label={label} checked={checked} indeterminate={indeterminate} onCheckedChange={onChange}>
      <BaseCheckbox.Indicator className="ds-checkbox-indicator">{indeterminate ? <MinusIcon /> : <CheckIcon />}</BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}

export function Table<Row>({ caption, columns, rows, rowKey, sort, defaultSort = null, onSortChange, selectable, selected, defaultSelected = [], onSelectedChange, loading, empty = 'Nothing to show', density = 'comfortable', className }: TableProps<Row>) {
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
  const keys = shown.map(rowKey);
  const all = keys.length > 0 && keys.every((k) => chosen.includes(k));
  const some = !all && keys.some((k) => chosen.includes(k));
  const select = (next: string[]) => { setInnerSelected(next); onSelectedChange?.(next); };
  const toggleSort = (key: string) => {
    const next: TableSort = { key, direction: order?.key === key && order.direction === 'asc' ? 'desc' : 'asc' };
    setInnerSort(next);
    onSortChange?.(next);
  };
  const span = columns.length + (selectable ? 1 : 0);
  return (
    <div className={cx('ds-table-scroll ds-focusable', className)} role="region" aria-label={`${caption}, scrollable`} tabIndex={0}>
      <table className="ds-table ds-text-body" data-density={density} aria-busy={loading || undefined}>
        <caption className="ds-table-caption">{caption}</caption>
        <thead>
          <tr>
            {selectable && (
              <th className="ds-table-check"><Check label="Select all rows" checked={all} indeterminate={some} onChange={(on) => select(on ? [...new Set([...chosen, ...keys])] : chosen.filter((k) => !keys.includes(k)))} /></th>
            )}
            {columns.map((c) => (
              <th key={c.key} scope="col" data-align={c.align} aria-sort={order?.key === c.key ? (order.direction === 'asc' ? 'ascending' : 'descending') : undefined}>
                {c.sortValue ? (
                  <button type="button" className="ds-table-sort ds-focusable" onClick={() => toggleSort(c.key)} data-direction={order?.key === c.key ? order.direction : undefined}>
                    {c.header}
                    <ChevronIcon />
                  </button>
                ) : c.hideHeader ? <span className="ds-table-hidden">{c.header}</span> : c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading && Array.from({ length: 4 }, (_, i) => (
            <tr key={i}>
              {Array.from({ length: span }, (_, j) => <td key={j}><Skeleton width={j === 0 && selectable ? '1rem' : '70%'} /></td>)}
            </tr>
          ))}
          {!loading && shown.length === 0 && <tr data-empty><td colSpan={span}>{empty}</td></tr>}
          {!loading && shown.map((row) => {
            const key = rowKey(row);
            const on = chosen.includes(key);
            return (
              <tr key={key} data-selected={(selectable && on) || undefined}>
                {selectable && <td className="ds-table-check"><Check label={`Select row ${key}`} checked={on} onChange={(next) => select(next ? [...chosen, key] : chosen.filter((k) => k !== key))} /></td>}
                {columns.map((c) => <td key={c.key} data-align={c.align}>{c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? '')}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
