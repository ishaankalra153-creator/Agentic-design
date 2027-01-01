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
};

export function Checkbox({ label, description, className, indeterminate, ...props }: CheckboxProps) {
  const id = useId();
  return (
    <label className="ds-choice ds-text-body">
      <BaseCheckbox.Root {...props} aria-labelledby={`${id}-label`} aria-describedby={description ? `${id}-description` : undefined} indeterminate={indeterminate} className={mergeClass('ds-checkbox ds-focusable', className)}>
        <BaseCheckbox.Indicator className="ds-checkbox-indicator">
          {indeterminate ? <MinusIcon /> : <CheckIcon />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span className="ds-choice-text">
        <span id={`${id}-label`}>{label}</span>
        {description && <span id={`${id}-description`} className="ds-choice-description">{description}</span>}
      </span>
    </label>
  );
}
