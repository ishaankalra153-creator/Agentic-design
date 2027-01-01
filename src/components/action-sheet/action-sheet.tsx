import { Dialog as Base } from '@base-ui/react/dialog';
import type { ReactElement, ReactNode } from 'react';
import { usePlatform, type Platform } from '../../utils/platform';
import './action-sheet.css';

export type ActionSheetAction = {
  label: string;
  onSelect?: () => void;
  icon?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
};

export type ActionSheetProps = {
  trigger?: ReactElement<Record<string, unknown>>;
  /** What the actions apply to. Always give one: it names the sheet. */
  title: ReactNode;
  message?: ReactNode;
  actions: ActionSheetAction[];
  /** iOS shows it as a separate button; Android keeps it for screen readers. */
  cancelLabel?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  platform?: Platform;
};

export function ActionSheet({ trigger, title, message, actions, cancelLabel = 'Cancel', open, onOpenChange, platform }: ActionSheetProps) {
  const os = usePlatform(platform);
  return (
    <Base.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal>
        <Base.Backdrop className="ds-actions-backdrop" />
        <Base.Popup className="ds-actions ds-text-body" data-platform={os}>
          <div className="ds-actions-group">
            <div className="ds-actions-header">
              <Base.Title className="ds-actions-title">{title}</Base.Title>
              {message && <Base.Description className="ds-actions-message">{message}</Base.Description>}
            </div>
            {actions.map((a) => (
              <Base.Close key={a.label} className="ds-actions-item ds-focusable" data-destructive={a.destructive || undefined} disabled={a.disabled} onClick={a.onSelect}>
                {os === 'android' && a.icon && <span aria-hidden="true">{a.icon}</span>}
                {a.label}
              </Base.Close>
            ))}
          </div>
          <Base.Close className="ds-actions-item ds-actions-cancel ds-focusable">{cancelLabel}</Base.Close>
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}
