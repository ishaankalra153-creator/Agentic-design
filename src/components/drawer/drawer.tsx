import { Drawer as Base } from '@base-ui/react/drawer';
import type { ReactElement, ReactNode } from 'react';
import { CloseIcon } from '../../utils/icons';
import './drawer.css';

export type DrawerProps = {
  /** The element that opens the drawer. Omit when controlling `open`. */
  trigger?: ReactElement<Record<string, unknown>>;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Actions pinned to the bottom. */
  footer?: ReactNode;
  /** Edge it slides from. Swiping back toward that edge closes it. */
  side?: 'right' | 'left' | 'bottom';
  /** Width for side drawers. */
  size?: 'sm' | 'md' | 'lg';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const DrawerClose = Base.Close;

const swipe = { right: 'right', left: 'left', bottom: 'down' } as const;

export function Drawer({ trigger, title, description, children, footer, side = 'right', size = 'md', open, onOpenChange }: DrawerProps) {
  return (
    <Base.Root open={open} onOpenChange={onOpenChange} swipeDirection={swipe[side]}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal>
        <Base.Backdrop className="ds-drawer-backdrop" />
        <Base.Viewport className="ds-drawer-viewport" data-side={side}>
          <Base.Popup className="ds-drawer ds-text-body" data-side={side} data-size={size}>
            {side === 'bottom' && <span className="ds-drawer-handle" aria-hidden="true" />}
            <div className="ds-drawer-header">
              <Base.Title className="ds-drawer-title">{title}</Base.Title>
              <Base.Close className="ds-drawer-x ds-focusable" aria-label="Close"><CloseIcon /></Base.Close>
              {description && <Base.Description className="ds-drawer-description">{description}</Base.Description>}
            </div>
            <Base.Content className="ds-drawer-body">{children}</Base.Content>
            {footer && <div className="ds-drawer-footer">{footer}</div>}
          </Base.Popup>
        </Base.Viewport>
      </Base.Portal>
    </Base.Root>
  );
}
