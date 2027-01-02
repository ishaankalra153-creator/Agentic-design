import { Collapsible as Base } from '@base-ui/react/collapsible';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { ChevronIcon } from '../../utils/icons';
import './collapsible.css';

export type CollapsibleProps = {
  /** Text of the button that opens the region. */
  label: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** `card` puts the trigger and content on one surface. */
  variant?: 'plain' | 'card';
  /** Short text at the far end of the trigger, such as a count. */
  end?: ReactNode;
  disabled?: boolean;
  className?: string;
};

export function Collapsible({ label, children, open, defaultOpen, onOpenChange, variant = 'plain', end, disabled, className }: CollapsibleProps) {
  return (
    <Base.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} disabled={disabled} className={cx('ds-collapsible ds-text-body', className)} data-variant={variant}>
      <Base.Trigger className="ds-collapsible-trigger ds-text-label ds-focusable">
        <ChevronIcon className="ds-icon ds-collapsible-chevron" />
        <span className="ds-collapsible-label">{label}</span>
        {end != null && <span className="ds-collapsible-end">{end}</span>}
      </Base.Trigger>
      <Base.Panel className="ds-collapsible-panel">
        <div className="ds-collapsible-content">{children}</div>
      </Base.Panel>
    </Base.Root>
  );
}
