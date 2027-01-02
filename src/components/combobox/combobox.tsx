import { Combobox as Base } from '@base-ui/react/combobox';
import { Field } from '@base-ui/react/field';
import { useRef, type ReactNode } from 'react';
import { CheckIcon, ChevronIcon, CloseIcon } from '../../utils/icons';
import '../input/input.css';
import './combobox.css';

export type ComboboxOption = { value: string; label: string; description?: string; disabled?: boolean };

export type ComboboxProps = {
  /** Visible label. */
  label: ReactNode;
  options: ComboboxOption[];
  /** Let people pick several; values become an array and show as chips. */
  multiple?: boolean;
  /** A string, or a string array when `multiple`. */
  value?: string | string[] | null;
  defaultValue?: string | string[] | null;
  onValueChange?: (value: string | string[] | null) => void;
  placeholder?: string;
  /** Shown when nothing matches the query. */
  emptyText?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  name?: string;
};

export function Combobox({ label, options, multiple = false, value, defaultValue, onValueChange, placeholder, emptyText = 'No matches', description, error, disabled, required, name }: ComboboxProps) {
  const anchor = useRef<HTMLDivElement>(null);
  // Base UI works with option objects; the public API works with their string values.
  const toItems = (v: string | string[] | null | undefined) => {
    if (v === undefined) return undefined;
    if (multiple) return options.filter((o) => (Array.isArray(v) ? v : v ? [v] : []).includes(o.value));
    return options.find((o) => o.value === v) ?? null;
  };
  const toValue = (next: ComboboxOption | ComboboxOption[] | null) => (Array.isArray(next) ? next.map((o) => o.value) : (next?.value ?? null));
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled} name={name}>
      <Base.Root
        items={options}
        multiple={multiple}
        value={toItems(value) as never}
        defaultValue={toItems(defaultValue) as never}
        onValueChange={(next: unknown) => onValueChange?.(toValue(next as ComboboxOption))}
        required={required}
        autoHighlight
      >
        <Base.Label className="ds-field-label ds-text-label-sm">{label}</Base.Label>
        <Base.InputGroup ref={anchor} className="ds-combobox ds-text-body" data-multiple={multiple || undefined}>
          <Base.Chips className="ds-combobox-chips">
            {multiple && (
              <Base.Value>
                {(selected: ComboboxOption[]) =>
                  selected.map((o) => (
                    <Base.Chip key={o.value} className="ds-combobox-chip" aria-label={o.label}>
                      {o.label}
                      <Base.ChipRemove className="ds-combobox-button ds-focusable" aria-label={`Remove ${o.label}`}><CloseIcon /></Base.ChipRemove>
                    </Base.Chip>
                  ))
                }
              </Base.Value>
            )}
            <Base.Input className="ds-combobox-input" placeholder={placeholder} />
          </Base.Chips>
          <Base.Clear className="ds-combobox-button ds-focusable" aria-label="Clear"><CloseIcon /></Base.Clear>
          <Base.Trigger className="ds-combobox-button ds-focusable" aria-label="Show options"><ChevronIcon /></Base.Trigger>
        </Base.InputGroup>
        <Base.Portal>
          <Base.Positioner className="ds-combobox-positioner" anchor={anchor} sideOffset={4}>
            <Base.Popup className="ds-combobox-popup ds-text-body">
              <Base.Empty><div className="ds-combobox-empty">{emptyText}</div></Base.Empty>
              <Base.List>
                {(o: ComboboxOption) => (
                  <Base.Item key={o.value} value={o} disabled={o.disabled} className="ds-combobox-item">
                    <span className="ds-option-text">
                      {o.label}
                      {o.description && <span className="ds-option-description">{o.description}</span>}
                    </span>
                    <Base.ItemIndicator><CheckIcon /></Base.ItemIndicator>
                  </Base.Item>
                )}
              </Base.List>
            </Base.Popup>
          </Base.Positioner>
        </Base.Portal>
      </Base.Root>
      {description && <Field.Description className="ds-field-description ds-text-meta">{description}</Field.Description>}
      {error && <Field.Error match className="ds-field-error ds-text-meta">{error}</Field.Error>}
    </Field.Root>
  );
}
