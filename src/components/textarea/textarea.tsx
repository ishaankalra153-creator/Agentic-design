import { Field } from '@base-ui/react/field';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import '../input/input.css';
import './textarea.css';

export type TextareaProps = ComponentPropsWithoutRef<'textarea'> & {
  /** Visible label. Required: placeholders are not labels. */
  label: ReactNode;
  description?: ReactNode;
  /** Error message. When set, the field is marked invalid. */
  error?: ReactNode;
};

export function Textarea({ label, description, error, disabled, className, rows = 4, name, ...props }: TextareaProps) {
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled} name={name}>
      <Field.Label className="ds-field-label ds-text-label">{label}</Field.Label>
      <Field.Control render={<textarea rows={rows} {...props} />} className={cx('ds-textarea ds-text-body', className)} />
      {description && <Field.Description className="ds-field-description ds-text-body">{description}</Field.Description>}
      {error && <Field.Error match className="ds-field-error ds-text-body">{error}</Field.Error>}
    </Field.Root>
  );
}
