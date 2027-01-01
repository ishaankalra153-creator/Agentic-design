import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { cx } from '../../utils/cx';
import { usePlatform, type Platform } from '../../utils/platform';
import './wheel-picker.css';

export type WheelOption = { value: string; label: string };

export type WheelPickerProps = {
  /** Accessible name of the column. */
  label: string;
  options: WheelOption[];
  value: string;
  onValueChange: (value: string) => void;
  platform?: Platform;
  className?: string;
};

/** A scrolling column that snaps to the chosen value. */
export function WheelPicker({ label, options, value, onValueChange, platform, className }: WheelPickerProps) {
  const os = usePlatform(platform);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  const rowHeight = () => (list.current?.querySelector<HTMLElement>('[role="option"]')?.offsetHeight ?? 1);

  useEffect(() => {
    const el = list.current;
    if (el && Math.abs(el.scrollTop - index * rowHeight()) > 1) el.scrollTop = index * rowHeight();
  }, [index, options.length]);

  const choose = (i: number) => {
    const next = options[Math.max(0, Math.min(options.length - 1, i))];
    if (next && next.value !== value) onValueChange(next.value);
  };
  const key = (e: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowUp: index - 1, ArrowDown: index + 1, PageUp: index - 5, PageDown: index + 5, Home: 0, End: options.length - 1 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    choose(moves[e.key]!);
  };

  return (
    <div className={cx('ds-wheel ds-text-body', className)} data-platform={os}>
      <div
        ref={list}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`${id}-${index}`}
        tabIndex={0}
        className="ds-wheel-list ds-focusable"
        onKeyDown={key}
        onScroll={() => {
          clearTimeout(settle.current);
          settle.current = setTimeout(() => list.current && choose(Math.round(list.current.scrollTop / rowHeight())), 120);
        }}
      >
        {options.map((o, i) => (
          <div key={o.value} id={`${id}-${i}`} role="option" aria-selected={i === index} className="ds-wheel-option" onClick={() => choose(i)}>
            {o.label}
          </div>
        ))}
      </div>
    </div>
  );
}
