import { Popover } from '@base-ui/react/popover';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../../utils/cx';
import { BackIcon, CalendarIcon, ChevronIcon } from '../../utils/icons';
import './date-range-picker.css';

export type DateRange = { start: Date; end: Date };
export type DatePreset = { label: string; range: () => DateRange };

export type DateRangePickerProps = {
  label: string;
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  /** Fires once per choice: a preset, or the second day. */
  onValueChange?: (value: DateRange) => void;
  /** Shortcuts beside the calendar. Pass [] for the calendar alone. */
  presets?: DatePreset[];
  min?: Date;
  max?: Date;
  /** BCP 47 tag for month and day names. */
  locale?: string;
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  placeholder?: string;
  disabled?: boolean;
  /** Submits as `YYYY-MM-DD/YYYY-MM-DD`. */
  name?: string;
  className?: string;
};

const day = (y: number, m: number, d: number) => new Date(y, m, d);
const strip = (d: Date) => day(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d: Date, n: number) => day(d.getFullYear(), d.getMonth(), d.getDate() + n);
const month = (d: Date, n: number) => {
  const last = day(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return day(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};
const same = (a: Date, b: Date) => strip(a).getTime() === strip(b).getTime();
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const lastDays = (n: number) => () => ({ start: add(new Date(), 1 - n), end: strip(new Date()) });
export const defaultDatePresets: DatePreset[] = [
  { label: 'Today', range: lastDays(1) },
  { label: 'Last 7 days', range: lastDays(7) },
  { label: 'Last 30 days', range: lastDays(30) },
  { label: 'This month', range: () => ({ start: day(new Date().getFullYear(), new Date().getMonth(), 1), end: strip(new Date()) }) },
  { label: 'Year to date', range: () => ({ start: day(new Date().getFullYear(), 0, 1), end: strip(new Date()) }) },
];

export function DateRangePicker({ label, value, defaultValue = null, onValueChange, presets = defaultDatePresets, min, max, locale = 'en-GB', weekStartsOn = 1, placeholder = 'Select dates', disabled, name, className }: DateRangePickerProps) {
  const [inner, setInner] = useState<DateRange | null>(defaultValue);
  const current = value !== undefined ? value : inner;
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(() => strip(current?.end ?? new Date()));
  const [anchor, setAnchor] = useState<Date | null>(null);
  const [hover, setHover] = useState<Date | null>(null);
  const grid = useRef<HTMLTableElement>(null);
  const id = useId();

  const low = min && strip(min);
  const high = max && strip(max);
  const blocked = (d: Date) => Boolean((low && d < low) || (high && d > high));
  const clamp = (d: Date) => (low && d < low ? low : high && d > high ? high : d);

  const change = (next: boolean) => {
    if (next) { setCursor(clamp(strip(current?.end ?? new Date()))); setAnchor(null); setHover(null); }
    setOpen(next);
  };
  const commit = (range: DateRange) => { setInner(range); onValueChange?.(range); setAnchor(null); setOpen(false); };
  const pick = (d: Date) => {
    if (blocked(d)) return;
    setCursor(d);
    if (!anchor) { setAnchor(d); setHover(d); return; }
    commit(d < anchor ? { start: d, end: anchor } : { start: anchor, end: d });
  };

  const short = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' });
  const full = new Intl.DateTimeFormat(locale, { dateStyle: 'full' });
  const presetLabel = current && presets.find((p) => { const r = p.range(); return same(r.start, current.start) && same(r.end, current.end); })?.label;
  const text = !current ? placeholder : presetLabel ?? (same(current.start, current.end) ? short.format(current.start) : `${short.format(current.start)} – ${short.format(current.end)}`);

  const shown = anchor ? { a: anchor, b: hover ?? anchor } : current ? { a: current.start, b: current.end } : null;
  const from = shown && (shown.a < shown.b ? shown.a : shown.b);
  const to = shown && (shown.a < shown.b ? shown.b : shown.a);

  const y = cursor.getFullYear();
  const m = cursor.getMonth();
  const lead = (day(y, m, 1).getDay() - weekStartsOn + 7) % 7;
  const count = day(y, m + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((lead + count) / 7) * 7 }, (_, i) => (i < lead || i >= lead + count ? null : day(y, m, i - lead + 1)));

  const key = (e: KeyboardEvent) => {
    const column = (cursor.getDay() - weekStartsOn + 7) % 7;
    const next =
      e.key === 'ArrowLeft' ? add(cursor, -1) : e.key === 'ArrowRight' ? add(cursor, 1) :
      e.key === 'ArrowUp' ? add(cursor, -7) : e.key === 'ArrowDown' ? add(cursor, 7) :
      e.key === 'Home' ? add(cursor, -column) : e.key === 'End' ? add(cursor, 6 - column) :
      e.key === 'PageUp' ? month(cursor, e.shiftKey ? -12 : -1) : e.key === 'PageDown' ? month(cursor, e.shiftKey ? 12 : 1) : null;
    if (!next) return;
    e.preventDefault();
    const target = clamp(next);
    setCursor(target);
    if (anchor) setHover(target);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus());
  };

  return (
    <div className={cx('ds-range ds-field ds-text-body', className)}>
      <span className="ds-field-label ds-text-label" id={`${id}-label`}>{label}</span>
      <Popover.Root open={open} onOpenChange={(next, details) => {
        // Escape first drops a half-made range, then closes.
        if (!next && anchor && details.reason === 'escape-key') { details.cancel(); setAnchor(null); return; }
        change(next);
      }}>
        <Popover.Trigger className="ds-range-trigger ds-focusable" disabled={disabled} aria-labelledby={`${id}-label ${id}-value`}>
          <CalendarIcon />
          <span className="ds-range-value" id={`${id}-value`} data-placeholder={current ? undefined : ''}>{text}</span>
          <ChevronIcon />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner className="ds-range-positioner" sideOffset={6} align="start">
            <Popover.Popup className="ds-range-popup ds-text-body" aria-label={label}>
              {presets.length > 0 && (
                <div className="ds-range-presets" role="group" aria-label="Quick ranges">
                  {presets.map((p) => (
                    <button key={p.label} type="button" className="ds-range-preset ds-focusable" aria-pressed={presetLabel === p.label} onClick={() => { const r = p.range(); commit({ start: clamp(r.start), end: clamp(r.end) }); }}>{p.label}</button>
                  ))}
                </div>
              )}
              <div className="ds-range-calendar">
                <div className="ds-range-month">
                  <button type="button" className="ds-range-nav ds-focusable" aria-label="Previous month" disabled={Boolean(low && day(y, m, 1) <= low)} onClick={() => setCursor(clamp(month(cursor, -1)))}><BackIcon /></button>
                  <span className="ds-text-label" aria-live="polite">{new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(cursor)}</span>
                  <button type="button" className="ds-range-nav ds-focusable" aria-label="Next month" disabled={Boolean(high && day(y, m + 1, 1) > high)} onClick={() => setCursor(clamp(month(cursor, 1)))}><BackIcon className="ds-icon ds-range-forward" /></button>
                </div>
                <table ref={grid} className="ds-range-grid" role="grid" aria-label={new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(cursor)} onKeyDown={key} onPointerLeave={() => anchor && setHover(cursor)}>
                  <thead>
                    <tr>{Array.from({ length: 7 }, (_, i) => { const d = day(2023, 0, 1 + ((i + weekStartsOn) % 7)); return <th key={i} scope="col" className="ds-text-caption" abbr={new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(d)}>{new Intl.DateTimeFormat(locale, { weekday: 'narrow' }).format(d)}</th>; })}</tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: cells.length / 7 }, (_, row) => (
                      <tr key={row}>
                        {cells.slice(row * 7, row * 7 + 7).map((date, i) => {
                          if (!date) return <td key={i} />;
                          const inRange = from && to && date >= from && date <= to;
                          const edge = inRange ? (same(from, to) ? 'single' : same(date, from) ? 'start' : same(date, to) ? 'end' : 'middle') : undefined;
                          return (
                            <td key={i} data-range={edge} aria-selected={Boolean(inRange)}>
                              <button type="button" className="ds-range-day ds-focusable" tabIndex={same(date, cursor) ? 0 : -1} aria-label={full.format(date)} aria-current={same(date, new Date()) ? 'date' : undefined} disabled={blocked(date)} onClick={() => pick(date)} onPointerEnter={() => anchor && !blocked(date) && setHover(date)}>
                                {date.getDate()}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="ds-range-status ds-text-caption" aria-live="polite">{anchor ? `From ${short.format(anchor)}. Choose the end date.` : 'Choose the start date.'}</p>
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
      {name && <input type="hidden" name={name} value={current ? `${iso(current.start)}/${iso(current.end)}` : ''} />}
    </div>
  );
}
