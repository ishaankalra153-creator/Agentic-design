import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { ChevronIcon, MoreIcon } from '../../utils/icons';
import { usePlatform, type Platform } from '../../utils/platform';
import './list.css';

export type ListGroupProps = {
  header?: ReactNode;
  footer?: ReactNode;
  /** `ListRow` elements. */
  children: ReactNode;
  platform?: Platform;
  className?: string;
};

export function ListGroup({ header, footer, children, platform, className }: ListGroupProps) {
  const os = usePlatform(platform);
  return (
    <div className={cx('ds-list ds-text-body', className)} data-platform={os}>
      {header && <div className="ds-list-header">{header}</div>}
      <ul className="ds-list-rows">{children}</ul>
      {footer && <div className="ds-list-footer">{footer}</div>}
    </div>
  );
}

export type SwipeAction = { label: string; onSelect: () => void; destructive?: boolean };

export type ListRowProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  leading?: ReactNode;
  /** A value, switch or badge at the end. */
  trailing?: ReactNode;
  /** Makes the row a button. Do not combine with an interactive `trailing`. */
  onPress?: () => void;
  /** Revealed by swiping toward the start, or from the row's actions button. */
  actions?: SwipeAction[];
  /** Names the actions button when `title` is not plain text. */
  actionsLabel?: string;
};

const ACTION_WIDTH = 80;

export function ListRow({ title, subtitle, leading, trailing, onPress, actions, actionsLabel }: ListRowProps) {
  const [open, setOpen] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef<{ x: number; y: number; base: number } | null>(null);
  const moved = useRef(false);
  const width = (actions?.length ?? 0) * ACTION_WIDTH;
  const offset = drag ?? (open ? width : 0);
  const sign = (el: Element) => (getComputedStyle(el).direction === 'rtl' ? -1 : 1);

  const down = (e: PointerEvent) => {
    moved.current = false;
    if (actions?.length) start.current = { x: e.clientX, y: e.clientY, base: offset };
  };
  const move = (e: PointerEvent) => {
    const s = start.current;
    if (!s) return;
    const dx = (s.x - e.clientX) * sign(e.currentTarget);
    if (drag === null) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - s.y)) return;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    moved.current = true;
    setDrag(Math.max(0, Math.min(width, s.base + dx)));
  };
  const end = () => {
    start.current = null;
    if (drag === null) return;
    setOpen(drag > width / 2);
    setDrag(null);
  };

  const content = (
    <>
      {leading && <span className="ds-list-leading">{leading}</span>}
      <span className="ds-list-text">
        <span className="ds-list-title">{title}</span>
        {subtitle && <span className="ds-list-subtitle">{subtitle}</span>}
      </span>
      {trailing && <span className="ds-list-trailing">{trailing}</span>}
      {onPress && <ChevronIcon className="ds-icon ds-list-chevron" />}
    </>
  );

  return (
    <li
      className="ds-list-row"
      data-open={open || undefined}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div
        className="ds-list-surface"
        data-dragging={drag !== null || undefined}
        data-swipeable={actions?.length ? '' : undefined}
        style={offset ? { transform: `translateX(calc(${-offset}px * var(--ds-list-direction, 1)))` } : undefined}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onClickCapture={(e) => {
          // A swipe must not also press the row.
          if (moved.current) { e.stopPropagation(); e.preventDefault(); moved.current = false; }
          else if (open) { e.stopPropagation(); setOpen(false); }
        }}
      >
        {onPress ? (
          <button type="button" className="ds-list-content ds-focusable" onClick={onPress}>{content}</button>
        ) : (
          <div className="ds-list-content">{content}</div>
        )}
        {actions?.length ? (
          <button
            type="button"
            className="ds-list-more ds-focusable"
            aria-expanded={open}
            aria-label={actionsLabel ?? `Actions for ${typeof title === 'string' ? title : 'this item'}`}
            onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
            onClickCapture={(e) => { if (open) { e.stopPropagation(); setOpen(false); } }}
          >
            <MoreIcon />
          </button>
        ) : null}
      </div>
      {actions?.length ? (
        <div className="ds-list-actions" style={{ width }} inert={!open}>
          {actions.map((a) => (
            <button key={a.label} type="button" className="ds-list-action ds-focusable" data-destructive={a.destructive || undefined} onClick={() => { setOpen(false); a.onSelect(); }}>
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </li>
  );
}
