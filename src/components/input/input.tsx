import { Field } from '@base-ui/react/field';
import type { ReactNode } from 'react';
import { mergeClass } from '../../utils/cx';
import './input.css';

export type InputProps = Omit<Field.Control.Props, 'size'> & {
  /** Visible label. Required: placeholders are not labels. */
  label: ReactNode;
  description?: ReactNode;
  /** Error message. When set, the field is marked invalid. */
  error?: ReactNode;
};

export function Input({ label, description, error, disabled, className, ...props }: InputProps) {
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled}>
      <Field.Label className="ds-field-label ds-text-label">{label}</Field.Label>
      <Field.Control {...props} className={mergeClass('ds-input ds-focusable', className)} />
      {description && <Field.Description className="ds-field-description ds-text-body">{description}</Field.Description>}
      {error && (
        <Field.Error match className="ds-field-error ds-text-body">
          {error}
        </Field.Error>
      )}
    </Field.Root>
  );
}
