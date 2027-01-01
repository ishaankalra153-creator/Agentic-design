import { Switch as BaseSwitch } from '@base-ui/react/switch';
import type { ReactNode } from 'react';
import { mergeClass } from '../../utils/cx';
import '../../styles/choice.css';
import './switch.css';

export type SwitchProps = BaseSwitch.Root.Props & {
  /** Names the setting, not the action. It must not change when toggled. */
  label: ReactNode;
};

export function Switch({ label, className, ...props }: SwitchProps) {
  return (
    <label className="ds-choice ds-text-body">
      <BaseSwitch.Root {...props} className={mergeClass('ds-switch ds-focusable', className)}>
        <BaseSwitch.Thumb className="ds-switch-thumb" />
      </BaseSwitch.Root>
      <span>{label}</span>
    </label>
  );
}
