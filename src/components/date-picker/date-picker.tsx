import { BackIcon, ChevronRightIcon } from '../../utils/icons';
import { Dialog as Base } from '@base-ui/react/dialog';
import { useRef, useState, type KeyboardEvent } from 'react';
import { usePlatform, type Platform } from '../../utils/platform';
import { BottomSheet, BottomSheetClose } from '../bottom-sheet';
import { Button } from '../button';
import { WheelPicker } from '../wheel-picker';
import './date-picker.css';

export type DatePickerProps = {
  label: string;
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date) => void;
  min?: Date;
  max?: Date;
  /** BCP 47 tag for month and day names. */
  locale?: string;
  disabled?: boolean;
  platform?: Platform;
};

const day = (y: number, m: number, d: number) => new Date(y, m, d);
const daysIn = (y: number, m: number) => day(y, m + 1, 0).getDate();
const strip = (d: Date) => day(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a: Date, b: Date) => strip(a).getTime() === strip(b).getTime();

/** Wheels in a sheet on iOS, a calendar in a dialog on Android. Weeks start on Sunday. */
export function DatePicker({ label, value, defaultValue = null, onValueChange, min, max, locale = 'en-GB', disabled, platform }: DatePickerProps) {
  const os = usePlatform(platform);
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const current = value !== undefined ? value : inner;
  const low = strip(min ?? day(new Date().getFullYear() - 100, 0, 1));
  const high = strip(max ?? day(new Date().getFullYear() + 50, 11, 31));
  const clamp = (d: Date) => (d < low ? low : d > high ? high : d);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => clamp(strip(current ?? new Date())));
  const grid = useRef<HTMLDivElement>(null);

  const change = (next: boolean) => {
    if (next) setDraft(clamp(strip(current ?? new Date())));
    setOpen(next);
  };
  const commit = () => { setInner(draft); onValueChange?.(draft); setOpen(false); };
  const text = current ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(current) : 'Select date';
  const trigger = (
    <button type="button" className="ds-picker-trigger ds-focusable" disabled={disabled}>
      <span>{label}</span>{' '}
      <span className="ds-picker-value">{text}</span>
    </button>
  );

  const y = draft.getFullYear();
  const m = draft.getMonth();
  const d = draft.getDate();
  const set = (yy: number, mm: number, dd: number) => setDraft(clamp(day(yy, mm, Math.min(dd, daysIn(yy, mm)))));

  if (os === 'ios') {
    const month = new Intl.DateTimeFormat(locale, { month: 'long' });
    return (
      <BottomSheet platform="ios" title={label} open={open} onOpenChange={change} trigger={trigger} action={<BottomSheetClose render={<Button size="sm" />} onClick={commit}>Done</BottomSheetClose>}>
        <div className="ds-picker-wheels">
          <WheelPicker label="Day" value={String(d)} onValueChange={(v) => set(y, m, Number(v))} options={Array.from({ length: daysIn(y, m) }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))} />
          <WheelPicker label="Month" value={String(m)} onValueChange={(v) => set(y, Number(v), d)} options={Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: month.format(day(2000, i, 1)) }))} />
          <WheelPicker label="Year" value={String(y)} onValueChange={(v) => set(Number(v), m, d)} options={Array.from({ length: high.getFullYear() - low.getFullYear() + 1 }, (_, i) => ({ value: String(low.getFullYear() + i), label: String(low.getFullYear() + i) }))} />
        </div>
      </BottomSheet>
    );
  }

  const key = (e: KeyboardEvent) => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let next: Date | null = null;
    if (e.key in step) next = day(y, m, d + step[e.key]!);
    else if (e.key === 'PageUp' || e.key === 'PageDown') {
      const to = day(y, m + (e.key === 'PageUp' ? -1 : 1), 1);
      next = day(to.getFullYear(), to.getMonth(), Math.min(d, daysIn(to.getFullYear(), to.getMonth())));
    }
    if (!next) return;
    e.preventDefault();
    setDraft(clamp(next));
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus());
  };
  const full = new Intl.DateTimeFormat(locale, { dateStyle: 'full' });
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });

  return (
    <Base.Root open={open} onOpenChange={change}>
      <Base.Trigger render={trigger} />
      <Base.Portal>
        <Base.Backdrop className="ds-picker-backdrop" />
        <Base.Popup className="ds-picker ds-text-body">
          <Base.Title className="ds-picker-title">{label}</Base.Title>
          <div className="ds-picker-month">
            <span aria-live="polite">{new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(draft)}</span>
            <button type="button" className="ds-picker-nav ds-focusable" aria-label="Previous month" disabled={day(y, m, 1) <= low} onClick={() => set(y, m - 1, d)}><BackIcon /></button>
            <button type="button" className="ds-picker-nav ds-focusable" aria-label="Next month" disabled={day(y, m + 1, 1) > high} onClick={() => set(y, m + 1, d)}><ChevronRightIcon /></button>
          </div>
          <div className="ds-picker-grid" ref={grid} role="group" aria-label="Days" onKeyDown={key}>
            {Array.from({ length: 7 }, (_, i) => <span key={`w${i}`} className="ds-picker-weekday" aria-hidden="true">{weekday.format(day(2023, 0, 1 + i))}</span>)}
            {Array.from({ length: day(y, m, 1).getDay() }, (_, i) => <span key={`b${i}`} />)}
            {Array.from({ length: daysIn(y, m) }, (_, i) => {
              const date = day(y, m, i + 1);
              return (
                <button key={i} type="button" className="ds-picker-day ds-focusable" tabIndex={i + 1 === d ? 0 : -1} aria-pressed={i + 1 === d} aria-current={same(date, new Date()) ? 'date' : undefined} aria-label={full.format(date)} disabled={date < low || date > high} onClick={() => setDraft(date)}>
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="ds-picker-footer">
            <Base.Close render={<Button variant="ghost" />}>Cancel</Base.Close>
            <Button variant="ghost" onClick={commit}>OK</Button>
          </div>
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}
