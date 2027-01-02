import { Field } from '@base-ui/react/field';
import { Select as BaseSelect } from '@base-ui/react/select';
import type { ReactNode } from 'react';
import { CheckIcon, ChevronIcon } from '../../utils/icons';
import '../input/input.css';
import './select.css';

export type SelectOption = { value: string; label: string; description?: string; icon?: ReactNode; disabled?: boolean };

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
  /** `sm` for toolbars and table rows. */
  size?: 'sm' | 'md';
};

export function Select({ label, options, placeholder = 'Select…', value, defaultValue, onValueChange, description, error, disabled, required, name, size = 'md' }: SelectProps) {
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled} name={name}>
      <BaseSelect.Root items={options} value={value} defaultValue={defaultValue} onValueChange={onValueChange} required={required}>
        <BaseSelect.Label className="ds-field-label ds-text-label-sm">{label}</BaseSelect.Label>
        <BaseSelect.Trigger className="ds-select ds-focusable ds-text-body" data-size={size}>
          <BaseSelect.Value className="ds-select-value" placeholder={placeholder} />
          <BaseSelect.Icon className="ds-select-icon"><ChevronIcon /></BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner className="ds-select-positioner" sideOffset={4} alignItemWithTrigger={false}>
            <BaseSelect.Popup className="ds-select-popup ds-text-body">
              <BaseSelect.List>
                {options.map((option) => (
                  <BaseSelect.Item key={option.value} value={option.value} disabled={option.disabled} className="ds-select-item">
                    <span className="ds-option">
                      {option.icon && <span className="ds-option-icon" aria-hidden="true">{option.icon}</span>}
                      <span className="ds-option-text">
                        <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                        {option.description && <span className="ds-option-description">{option.description}</span>}
                      </span>
                    </span>
                    <BaseSelect.ItemIndicator><CheckIcon /></BaseSelect.ItemIndicator>
                  </BaseSelect.Item>
                ))}
              </BaseSelect.List>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
      {description && <Field.Description className="ds-field-description ds-text-meta">{description}</Field.Description>}
      {error && <Field.Error match className="ds-field-error ds-text-meta">{error}</Field.Error>}
    </Field.Root>
  );
}
