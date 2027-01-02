import { Field } from '@base-ui/react/field';
import { Radio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { useId, type ReactNode } from 'react';
import './radio-group.css';

export type RadioOption = { value: string; label: string; description?: ReactNode; meta?: ReactNode; disabled?: boolean };

export type RadioGroupProps = {
  /** Names the group. */
  label: ReactNode;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** `card` for choices worth comparing, such as plans or fares. */
  variant?: 'default' | 'card';
  /** `horizontal` wraps onto new lines when space runs out. */
  orientation?: 'vertical' | 'horizontal';
  /** Context for the whole group. */
  description?: ReactNode;
};

export function RadioGroup({ label, options, value, defaultValue, onValueChange, error, disabled, required, name, variant = 'default', orientation = 'vertical', description }: RadioGroupProps) {
  const id = useId();
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled} name={name}>
      <span id={id} className="ds-field-label ds-text-label-sm">{label}</span>
      <BaseRadioGroup
        className="ds-radio-group"
        data-variant={variant}
        data-orientation={orientation}
        aria-labelledby={id}
        value={value}
        defaultValue={defaultValue}
        required={required}
        onValueChange={(next) => onValueChange?.(String(next))}
      >
        {/* Field.Item gives each option its own label and control ids. */}
        {options.map((option) => (
          <Field.Item key={option.value} disabled={option.disabled} render={<label className="ds-radio-row ds-text-body" />}>
            <Radio.Root value={option.value} disabled={option.disabled} className="ds-radio ds-focusable">
              <Radio.Indicator className="ds-radio-indicator" />
            </Radio.Root>
            <span className="ds-radio-text">
              <span>{option.label}</span>
              {option.description && <span className="ds-radio-description">{option.description}</span>}
            </span>
            {option.meta && <span className="ds-radio-meta">{option.meta}</span>}
          </Field.Item>
        ))}
      </BaseRadioGroup>
      {description && <Field.Description className="ds-field-description ds-text-meta">{description}</Field.Description>}
      {error && <Field.Error match className="ds-field-error ds-text-meta">{error}</Field.Error>}
    </Field.Root>
  );
}
