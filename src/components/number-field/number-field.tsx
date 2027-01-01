import { Field } from '@base-ui/react/field';
import { NumberField as Base } from '@base-ui/react/number-field';
import { useId, type ReactNode } from 'react';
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
  description?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
};

export function NumberField({ label, size = 'md', description, error, disabled, name, onValueChange, ...props }: NumberFieldProps) {
  const id = useId();
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled} name={name}>
      <Base.Root {...props} id={id} disabled={disabled} onValueChange={(next) => onValueChange?.(next)}>
        <label htmlFor={id} className="ds-field-label ds-text-label">{label}</label>
        <Base.Group className="ds-number" data-size={size}>
          <Base.Decrement className="ds-number-button ds-focusable" aria-label="Decrease"><MinusIcon /></Base.Decrement>
          <Base.Input className="ds-number-input ds-text-body" />
          <Base.Increment className="ds-number-button ds-focusable" aria-label="Increase"><PlusIcon /></Base.Increment>
        </Base.Group>
      </Base.Root>
      {description && <Field.Description className="ds-field-description ds-text-body">{description}</Field.Description>}
      {error && <Field.Error match className="ds-field-error ds-text-body">{error}</Field.Error>}
    </Field.Root>
  );
}
