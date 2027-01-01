import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import type { ReactElement, ReactNode, RefObject } from 'react';
import { CloseIcon } from '../../utils/icons';
import './dialog.css';

export type DialogProps = {
  /** The element that opens the dialog. Omit when controlling `open` yourself. */
  trigger?: ReactElement<Record<string, unknown>>;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Actions, primary last. Wrap dismiss buttons in `DialogClose`. */
  footer?: ReactNode;
  /** Element to focus on open. Defaults to the first focusable one. */
  initialFocus?: RefObject<HTMLElement | null>;
  /** Width on wide screens. Small screens always use a full-width sheet. */
  size?: 'sm' | 'md' | 'lg';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const DialogClose = BaseDialog.Close;

/** Centered on wide screens, a bottom sheet below 640px. */
export function Dialog({ trigger, title, description, children, footer, initialFocus, size = 'md', open, onOpenChange }: DialogProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <BaseDialog.Trigger render={trigger} />}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="ds-dialog-backdrop" />
        <BaseDialog.Popup className="ds-dialog ds-text-body" initialFocus={initialFocus} data-size={size}>
          <div className="ds-dialog-header">
            <BaseDialog.Title className="ds-dialog-title">{title}</BaseDialog.Title>
            <BaseDialog.Close className="ds-dialog-x ds-focusable" aria-label="Close">
              <CloseIcon />
            </BaseDialog.Close>
          </div>
          {description && <BaseDialog.Description className="ds-dialog-description">{description}</BaseDialog.Description>}
          {children}
          {footer && <div className="ds-dialog-footer">{footer}</div>}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
