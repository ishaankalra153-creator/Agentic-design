import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { useId, type ReactNode } from 'react';
import { cx, mergeClass } from '../../utils/cx';
import '../../styles/choice.css';
import './switch.css';

export type SwitchProps = BaseSwitch.Root.Props & {
  /** Names the setting, not the action. It must not change when toggled. */
  label: ReactNode;
  /** Says what being on does. Read out with the control. */
  description?: ReactNode;
  /** `sm` for dense settings lists and toolbars. */
  size?: 'sm' | 'md';
  /** Which side of the label the control sits on. `end` spreads them across the row. */
  side?: 'start' | 'end';
  /** The change is being saved. The thumb shows the new value and presses are ignored. */
  loading?: boolean;
};

export function Switch({ label, description, size = 'md', side = 'start', loading = false, className, disabled, readOnly, ...props }: SwitchProps) {
  const id = useId();
  return (
    <label className={cx('ds-choice ds-text-body')} data-side={side} data-disabled={disabled || undefined}>
      <BaseSwitch.Root
        {...props}
        disabled={disabled}
        readOnly={readOnly || loading}
        aria-busy={loading || undefined}
        data-loading={loading || undefined}
        aria-labelledby={`${id}-label`}
        aria-describedby={description ? `${id}-description` : undefined}
        data-size={size}
        className={mergeClass('ds-switch ds-focusable', className)}
      >
        <BaseSwitch.Thumb className="ds-switch-thumb">{loading && <span className="ds-switch-spinner" aria-hidden="true" />}</BaseSwitch.Thumb>
      </BaseSwitch.Root>
      <span className="ds-choice-text">
        <span id={`${id}-label`}>{label}</span>
        {description && <span id={`${id}-description`} className="ds-choice-description">{description}</span>}
      </span>
    </label>
  );
}
