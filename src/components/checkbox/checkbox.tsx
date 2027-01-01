import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import type { ReactNode } from 'react';
import { mergeClass } from '../../utils/cx';
import { CheckIcon, MinusIcon } from '../../utils/icons';
import '../../styles/choice.css';
import './checkbox.css';

export type CheckboxProps = BaseCheckbox.Root.Props & {
  /** Visible label. The whole row is the hit target. */
  label: ReactNode;
};

export function Checkbox({ label, className, indeterminate, ...props }: CheckboxProps) {
  return (
    <label className="ds-choice ds-text-body">
      <BaseCheckbox.Root {...props} indeterminate={indeterminate} className={mergeClass('ds-checkbox ds-focusable', className)}>
        <BaseCheckbox.Indicator className="ds-checkbox-indicator">
          {indeterminate ? <MinusIcon /> : <CheckIcon />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span>{label}</span>
    </label>
  );
}
