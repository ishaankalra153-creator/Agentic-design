import { useState } from 'react';
import { usePlatform, type Platform } from '../../utils/platform';
import { BottomSheet, BottomSheetClose } from '../bottom-sheet';
import { Button } from '../button';
import { WheelPicker } from '../wheel-picker';
import '../date-picker/date-picker.css';
import './time-picker.css';

export type TimePickerProps = {
  label: string;
  /** 24-hour `HH:MM`. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  minuteStep?: number;
  disabled?: boolean;
  platform?: Platform;
};

const pad = (n: number) => String(n).padStart(2, '0');

/** Hour and minute wheels in a sheet, styled for each platform. Uses a 24-hour clock. */
export function TimePicker({ label, value, defaultValue = '', onValueChange, minuteStep = 1, disabled, platform }: TimePickerProps) {
  const os = usePlatform(platform);
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [draft, setDraft] = useState('09:00');
  const [h = '09', m = '00'] = draft.split(':');
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => pad(i * minuteStep));
  const snap = (time: string) => {
    const [hh = '09', mm = '00'] = (time || '09:00').split(':');
    return `${hh}:${pad(Math.floor(Number(mm) / minuteStep) * minuteStep)}`;
  };
  return (
    <BottomSheet
      platform={os}
      title={label}
      onOpenChange={(open) => open && setDraft(snap(current))}
      trigger={
        <button type="button" className="ds-picker-trigger ds-focusable" disabled={disabled}>
          <span>{label}</span>{' '}
          <span className="ds-picker-value">{current || 'Select time'}</span>
        </button>
      }
      action={<BottomSheetClose render={<Button size="sm" />} onClick={() => { setInner(draft); onValueChange?.(draft); }}>{os === 'ios' ? 'Done' : 'OK'}</BottomSheetClose>}
    >
      <div className="ds-time-wheels">
        <WheelPicker platform={os} label="Hour" value={h} onValueChange={(v) => setDraft(`${v}:${m}`)} options={Array.from({ length: 24 }, (_, i) => ({ value: pad(i), label: pad(i) }))} />
        <span aria-hidden="true">:</span>
        <WheelPicker platform={os} label="Minute" value={m} onValueChange={(v) => setDraft(`${h}:${v}`)} options={minutes.map((v) => ({ value: v, label: v }))} />
      </div>
    </BottomSheet>
  );
}
