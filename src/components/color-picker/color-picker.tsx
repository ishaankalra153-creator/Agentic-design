import { Popover } from '@base-ui/react/popover';
import { useId, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { DropperIcon } from '../../utils/icons';
import './color-picker.css';

export type ColorPickerProps = {
  label: string;
  /** `#RRGGBB`. */
  value?: string;
  defaultValue?: string;
  /** Fires on every change, drag steps included, with uppercase `#RRGGBB`. */
  onValueChange?: (value: string) => void;
  /** Preset colours offered under the picker. */
  swatches?: string[];
  description?: ReactNode;
  disabled?: boolean;
  name?: string;
  className?: string;
};

type HSV = { h: number; s: number; v: number };

function toHsv(hex: string): HSV {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  const h = d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s: max === 0 ? 0 : d / max, v: max };
}

function toHex({ h, s, v }: HSV) {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, '0');
  };
  return `#${f(5)}${f(3)}${f(1)}`.toUpperCase();
}

/** Any CSS colour, or a bare hex code, as `#RRGGBB`. Returns null if it is not a colour. */
export function parseColor(input: string): string | null {
  let text = input.trim();
  if (/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(text)) text = `#${text}`;
  if (!text || !CSS.supports('color', text) || /^(inherit|initial|unset|revert|currentcolor|transparent)/i.test(text)) return null;
  // Painting one pixel lets the browser convert rgb(), hsl(), oklch() and names alike.
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.fillStyle = text;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((n) => n!.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

type Dropper = { new (): { open: () => Promise<{ sRGBHex: string }> } };

export function ColorPicker({ label, value, defaultValue = '#000000', onValueChange, swatches, description, disabled, name, className }: ColorPickerProps) {
  const [inner, setInner] = useState(() => defaultValue.toUpperCase());
  const current = (value ?? inner).toUpperCase();
  // Hue and saturation are lost in greys and black, so the picker keeps its own copy.
  const [memory, setMemory] = useState<HSV>(() => toHsv(current));
  const hsv = toHex(memory) === current ? memory : toHsv(current);
  const [draft, setDraft] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const id = useId();

  const emit = (hex: string) => { setInner(hex); setInvalid(false); if (hex !== current) onValueChange?.(hex); };
  const set = (next: HSV) => { setMemory(next); emit(toHex(next)); };
  const commit = () => {
    if (draft === null) return;
    const hex = parseColor(draft);
    if (hex) emit(hex); else setInvalid(true);
    setDraft(null);
  };

  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') { e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.focus(); }
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.getBoundingClientRect();
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    set({ h: hsv.h, s: clamp((e.clientX - box.left) / box.width), v: 1 - clamp((e.clientY - box.top) / box.height) });
  };
  const key = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 0.1 : 0.01;
    const move: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    const m = move[e.key];
    if (!m) return;
    e.preventDefault();
    set({ h: hsv.h, s: Math.min(1, Math.max(0, hsv.s + m[0])), v: Math.min(1, Math.max(0, hsv.v + m[1])) });
  };

  const EyeDropper = typeof window !== 'undefined' ? (window as unknown as { EyeDropper?: Dropper }).EyeDropper : undefined;

  return (
    <div className={cx('ds-color ds-field ds-text-body', className)}>
      <label className="ds-field-label ds-text-label-sm" htmlFor={id}>{label}</label>
      <Popover.Root>
        <div className="ds-color-field" data-invalid={invalid ? '' : undefined} data-disabled={disabled ? '' : undefined}>
          <Popover.Trigger className="ds-color-trigger ds-focusable" disabled={disabled} aria-label={`Open ${label} picker`}>
            <span className="ds-color-chip" style={{ background: current }} />
          </Popover.Trigger>
          <input id={id} className="ds-input-bare ds-color-input" value={draft ?? current} disabled={disabled} spellCheck={false} autoComplete="off" aria-invalid={invalid || undefined} aria-describedby={invalid || description ? `${id}-help` : undefined}
            onFocus={(e) => e.currentTarget.select()} onChange={(e) => setDraft(e.target.value)} onBlur={commit}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); commit(); } else if (e.key === 'Escape') { setDraft(null); setInvalid(false); } }} />
        </div>
        <Popover.Portal>
          <Popover.Positioner className="ds-color-positioner" sideOffset={6} align="start">
            <Popover.Popup className="ds-color-popup ds-text-body" aria-label={`${label} picker`}>
              {/* These gradients are the colour space itself, not theme colours. */}
              <div className="ds-color-area ds-focusable" role="slider" tabIndex={0} aria-label="Saturation and brightness" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(hsv.s * 100)} aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
                style={{ background: `linear-gradient(to top, black, transparent), linear-gradient(to right, white, hsl(${hsv.h} 100% 50%))` }}
                onPointerDown={drag} onPointerMove={drag} onKeyDown={key}>
                <span className="ds-color-thumb" style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: current }} />
              </div>
              <input type="range" className="ds-color-hue ds-focusable" aria-label="Hue" min={0} max={359} value={Math.round(hsv.h) % 360} onChange={(e) => set({ ...hsv, h: Number(e.target.value) })}
                style={{ background: 'linear-gradient(to right, red, yellow, lime, cyan, blue, magenta, red)' }} />
              <div className="ds-color-tools">
                <span className="ds-color-chip" style={{ background: current }} />
                <span className="ds-color-code ds-text-caption">{current}</span>
                {EyeDropper && (
                  <button type="button" className="ds-color-dropper ds-focusable" aria-label="Pick a colour from the screen" onClick={() => { new EyeDropper().open().then((r) => { const hex = parseColor(r.sRGBHex); if (hex) emit(hex); }, () => {}); }}><DropperIcon /></button>
                )}
              </div>
              {swatches && (
                <div className="ds-color-swatches" role="group" aria-label="Preset colours">
                  {swatches.map((s) => <button key={s} type="button" className="ds-color-swatch ds-focusable" aria-label={s.toUpperCase()} aria-pressed={s.toUpperCase() === current} style={{ background: s }} onClick={() => emit(s.toUpperCase())} />)}
                </div>
              )}
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
      {invalid ? <p className="ds-field-error ds-text-caption" id={`${id}-help`} role="alert">That is not a colour. Try a hex code, rgb() or a name.</p> : description && <p className="ds-field-description ds-text-caption" id={`${id}-help`}>{description}</p>}
      {name && <input type="hidden" name={name} value={current} disabled={disabled} />}
    </div>
  );
}
