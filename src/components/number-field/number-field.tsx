import { Field } from '@base-ui/react/field';
import { NumberField as Base } from '@base-ui/react/number-field';
import { useId, useState, type ReactNode } from 'react';
import { MinusIcon, PlusIcon } from '../../utils/icons';
import '../input/input.css';
import './number-field.css';

export type NumberFieldProps = {
  label: ReactNode;
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** Amount per button press or arrow key. Shift multiplies by ten. */
  step?: number;
  /** `Intl.NumberFormat` options, for currency, percent or units. */
  format?: Intl.NumberFormatOptions;
  size?: 'sm' | 'md';
  /** `row` puts the label beside a compact − value + counter, for guest and room counts. */
  layout?: 'stacked' | 'row';
  /** Words for the value, such as 'Any' for zero or '2+'. The field still holds the number. */
  formatValue?: (value: number) => string;
  description?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
};

export function NumberField({ label, size = 'md', layout = 'stacked', formatValue, description, error, disabled, name, onValueChange, ...props }: NumberFieldProps) {
  const id = useId();
  const [inner, setInner] = useState<number | null>(props.defaultValue ?? null);
  const current = props.value !== undefined ? props.value : inner;
  return (
    <Field.Root className="ds-field" data-layout={layout} invalid={Boolean(error)} disabled={disabled} name={name}>
      <Base.Root className="ds-number-root" {...props} id={id} disabled={disabled} onValueChange={(next) => { setInner(next); onValueChange?.(next); }}>
        <label htmlFor={id} className="ds-field-label ds-text-label-sm">{label}</label>
        <Base.Group className="ds-number" data-size={size}>
          <Base.Decrement className="ds-number-button ds-focusable" aria-label={typeof label === 'string' ? `Decrease ${label.toLowerCase()}` : 'Decrease'}><MinusIcon /></Base.Decrement>
          <span className="ds-number-value" data-formatted={formatValue && current !== null ? '' : undefined}>
            <Base.Input className="ds-number-input ds-text-body" />
            {formatValue && current !== null && <span className="ds-number-words ds-text-body" aria-hidden="true">{formatValue(current)}</span>}
          </span>
          <Base.Increment className="ds-number-button ds-focusable" aria-label={typeof label === 'string' ? `Increase ${label.toLowerCase()}` : 'Increase'}><PlusIcon /></Base.Increment>
        </Base.Group>
      </Base.Root>
      {description && <Field.Description className="ds-field-description ds-text-meta">{description}</Field.Description>}
      {error && <Field.Error match className="ds-field-error ds-text-meta">{error}</Field.Error>}
    </Field.Root>
  );
}
