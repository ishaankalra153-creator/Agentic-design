import { cx } from '../../utils/cx';
import { ChevronIcon } from '../../utils/icons';
import './pagination.css';

export type PaginationProps = {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Pages shown on each side of the current one. */
  siblings?: number;
  size?: 'sm' | 'md';
  /** Accessible name; change it when a page has two paginations. */
  label?: string;
  className?: string;
};

/** Page numbers with `null` where a run is collapsed. The length stays steady so buttons do not jump. */
function range(page: number, count: number, siblings: number): (number | null)[] {
  const slots = siblings * 2 + 5;
  const list = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (count <= slots) return list(1, count);
  const edge = slots - 2;
  if (page <= edge - siblings - 1) return [...list(1, edge), null, count];
  if (page >= count - edge + siblings + 2) return [1, null, ...list(count - edge + 1, count)];
  return [1, null, ...list(page - siblings, page + siblings), null, count];
}

export function Pagination({ page, pageCount, onPageChange, siblings = 1, size = 'md', label = 'Pagination', className }: PaginationProps) {
  const step = (to: number, name: string, direction: 'previous' | 'next') => {
    const off = to < 1 || to > pageCount;
    return (
      // aria-disabled keeps focus on the button when the last page is reached.
      <button type="button" className="ds-page ds-page-step ds-focusable" data-direction={direction} aria-label={name} aria-disabled={off || undefined} onClick={() => !off && onPageChange(to)}>
        <ChevronIcon />
      </button>
    );
  };
  return (
    <nav aria-label={label} className={cx('ds-pagination ds-text-label', className)} data-size={size}>
      {step(page - 1, 'Previous page', 'previous')}
      <ul>
        {range(page, pageCount, siblings).map((n, i) => (
          <li key={n ?? `gap-${i}`}>
            {n === null ? <span className="ds-page-gap">…</span> : (
              <button type="button" className="ds-page ds-focusable" aria-current={n === page ? 'page' : undefined} aria-label={`Page ${n}`} onClick={() => onPageChange(n)}>{n}</button>
            )}
          </li>
        ))}
      </ul>
      <span className="ds-page-summary" aria-live="polite">Page {page} of {pageCount}</span>
      {step(page + 1, 'Next page', 'next')}
    </nav>
  );
}
