import { Field } from '@base-ui/react/field';
import { Select as BaseSelect } from '@base-ui/react/select';
import type { ReactNode } from 'react';
import { CheckIcon, ChevronIcon } from '../../utils/icons';
import '../input/input.css';
import './select.css';

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = {
  label: ReactNode;
  options: SelectOption[];
  placeholder?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  description?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  name?: string;
};

export function Select({ label, options, placeholder = 'Select…', value, defaultValue, onValueChange, description, error, disabled, required, name }: SelectProps) {
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled} name={name}>
      <BaseSelect.Root items={options} value={value} defaultValue={defaultValue} onValueChange={onValueChange} required={required}>
        <BaseSelect.Label className="ds-field-label ds-text-label">{label}</BaseSelect.Label>
        <BaseSelect.Trigger className="ds-select ds-focusable ds-text-body">
          <BaseSelect.Value className="ds-select-value" placeholder={placeholder} />
          <BaseSelect.Icon className="ds-select-icon"><ChevronIcon /></BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner className="ds-select-positioner" sideOffset={4} alignItemWithTrigger={false}>
            <BaseSelect.Popup className="ds-select-popup ds-text-body">
              <BaseSelect.List>
                {options.map((option) => (
                  <BaseSelect.Item key={option.value} value={option.value} disabled={option.disabled} className="ds-select-item">
                    <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                    <BaseSelect.ItemIndicator><CheckIcon /></BaseSelect.ItemIndicator>
                  </BaseSelect.Item>
                ))}
              </BaseSelect.List>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
      {description && <Field.Description className="ds-field-description ds-text-body">{description}</Field.Description>}
      {error && <Field.Error match className="ds-field-error ds-text-body">{error}</Field.Error>}
    </Field.Root>
  );
}
