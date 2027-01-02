import { Field } from '@base-ui/react/field';
import type { ReactNode } from 'react';
import { mergeClass } from '../../utils/cx';
import { AlertIcon } from '../../utils/icons';
import './input.css';

export type InputProps = Omit<Field.Control.Props, 'size' | 'prefix'> & {
  /** Visible label. Required: placeholders are not labels. */
  label: ReactNode;
  description?: ReactNode;
  /** Error message. When set, the field is marked invalid. */
  error?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** 16px decorative icon inside the field. */
  iconStart?: ReactNode;
  /** Fixed text before the value, such as `https://` or a currency. */
  prefix?: ReactNode;
  /** Text or a small control after the value, such as a unit or a Copy button. */
  suffix?: ReactNode;
  /** Marks the field as optional beside its label. Say what is optional, not what is required. */
  optional?: boolean;
};

export function Input({ label, description, error, size = 'md', iconStart, prefix, suffix, optional, disabled, className, ...props }: InputProps) {
  const grouped = Boolean(iconStart || prefix || suffix);
  const control = <Field.Control {...props} className={mergeClass(grouped ? 'ds-input-bare' : 'ds-input ds-focusable', className)} data-size={size} />;
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled}>
      <span className="ds-field-head">
        <Field.Label className="ds-field-label ds-text-label-sm">{label}</Field.Label>
        {optional && <span className="ds-field-optional ds-text-meta">Optional</span>}
      </span>
      {grouped ? (
        <div className="ds-input ds-input-group" data-size={size} data-invalid={error ? '' : undefined} data-disabled={disabled || undefined}>
          {iconStart && <span className="ds-input-adornment" aria-hidden="true">{iconStart}</span>}
          {prefix && <span className="ds-input-adornment">{prefix}</span>}
          {control}
          {suffix && <span className="ds-input-adornment">{suffix}</span>}
        </div>
      ) : control}
      {description && <Field.Description className="ds-field-description ds-text-meta">{description}</Field.Description>}
      {error && (
        <Field.Error match className="ds-field-error ds-text-meta">
          <AlertIcon />
          <span>{error}</span>
        </Field.Error>
      )}
    </Field.Root>
  );
}
