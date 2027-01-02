import { useState } from 'react';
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
  /** Shows how much has been typed, out of `maxLength` when set. */
  showCount?: boolean;
  /** Controls inside the field, under the text: formatting on the start, the send button at the end. */
  toolbar?: ReactNode;
  /** Grows with what is typed, from `rows` upward, where the browser supports it. */
  autoResize?: boolean;
};

export function Textarea({ label, description, error, disabled, className, rows = 4, name, showCount, maxLength, toolbar, autoResize, onChange, ...props }: TextareaProps) {
  const [length, setLength] = useState(String(props.value ?? props.defaultValue ?? '').length);
  const count = props.value === undefined ? length : String(props.value).length;
  return (
    <Field.Root className="ds-field" invalid={Boolean(error)} disabled={disabled} name={name}>
      <Field.Label className="ds-field-label ds-text-label-sm">{label}</Field.Label>
      <div className="ds-textarea-box" data-invalid={error ? '' : undefined} data-disabled={disabled || undefined}>
        <Field.Control render={<textarea rows={rows} maxLength={maxLength} data-auto={autoResize || undefined} onChange={(event) => { setLength(event.target.value.length); onChange?.(event); }} {...props} />} className={cx('ds-textarea ds-text-body', className)} />
        {toolbar && <div className="ds-textarea-toolbar">{toolbar}</div>}
      </div>
      {(description || showCount) && (
        <div className="ds-textarea-foot">
          {description && <Field.Description className="ds-field-description ds-text-meta">{description}</Field.Description>}
          {showCount && <span className="ds-textarea-count" data-near={(maxLength && count >= maxLength * 0.9) || undefined} aria-live="polite">{count}{maxLength ? ` / ${maxLength}` : ''}</span>}
        </div>
      )}
      {error && <Field.Error match className="ds-field-error ds-text-meta">{error}</Field.Error>}
    </Field.Root>
  );
}
