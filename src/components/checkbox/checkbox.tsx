import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { useId, type ReactNode } from 'react';
import { mergeClass } from '../../utils/cx';
import { CheckIcon, MinusIcon } from '../../utils/icons';
import '../../styles/choice.css';
import './checkbox.css';

export type CheckboxProps = BaseCheckbox.Root.Props & {
  /** Visible label. The whole row is the hit target. */
  label: ReactNode;
  /** Extra detail under the label, read out with the control. */
  description?: ReactNode;
  /** `card` draws a bordered, selectable row, for choices that need explaining. */
  variant?: 'default' | 'card';
  /** Which side the box sits on. `end` suits rows in a settings list. */
  side?: 'start' | 'end';
  /** A short note at the end of the label, such as "Optional". */
  hint?: ReactNode;
  /** Why the box must be ticked. Shown under it and read with it. */
  error?: ReactNode;
};

export function Checkbox({ label, description, className, indeterminate, variant = 'default', side = 'start', hint, error, ...props }: CheckboxProps) {
  const id = useId();
  return (
    <label className="ds-choice ds-text-body" data-variant={variant} data-side={side} data-invalid={error ? true : undefined}>
      <BaseCheckbox.Root {...props} aria-labelledby={`${id}-label`} aria-describedby={[description && `${id}-description`, error && `${id}-error`].filter(Boolean).join(' ') || undefined} aria-invalid={error ? true : undefined} data-invalid={error ? '' : undefined} indeterminate={indeterminate} className={mergeClass('ds-checkbox ds-focusable', className)}>
        <BaseCheckbox.Indicator className="ds-checkbox-indicator">
          {indeterminate ? <MinusIcon /> : <CheckIcon />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className="ds-choice-text">
        <span className="ds-choice-head"><span id={`${id}-label`}>{label}</span>{hint && <span className="ds-choice-hint">{hint}</span>}</span>
        {description && <span id={`${id}-description`} className="ds-choice-description">{description}</span>}
        {error && <span id={`${id}-error`} className="ds-field-error">{error}</span>}
      </span>
    </label>
  );
}
