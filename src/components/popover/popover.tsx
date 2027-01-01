import { Popover as BasePopover } from '@base-ui/react/popover';
import type { ReactElement, ReactNode } from 'react';
import './popover.css';

export type PopoverProps = {
  trigger: ReactElement<Record<string, unknown>>;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const PopoverClose = BasePopover.Close;

export function Popover({ trigger, title, description, children, side = 'bottom', align = 'center', open, onOpenChange }: PopoverProps) {
  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange}>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <BasePopover.Positioner className="ds-popover-positioner" side={side} align={align} sideOffset={8}>
          <BasePopover.Popup className="ds-popover ds-text-body">
            <BasePopover.Title className="ds-popover-title ds-text-label">{title}</BasePopover.Title>
            {description && <BasePopover.Description className="ds-popover-description">{description}</BasePopover.Description>}
            {children}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
