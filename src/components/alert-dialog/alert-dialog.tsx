import { AlertDialog as Base } from '@base-ui/react/alert-dialog';
import type { ReactElement, ReactNode } from 'react';
import { usePlatform, type Platform } from '../../utils/platform';
import './alert-dialog.css';

export type AlertDialogAction = {
  label: string;
  onSelect?: () => void;
  /** `cancel` is placed where each platform expects the safe choice. */
  role?: 'default' | 'cancel' | 'destructive';
};

export type AlertDialogProps = {
  trigger?: ReactElement<Record<string, unknown>>;
  title: ReactNode;
  message?: ReactNode;
  /** One to three. Include a `cancel` action beside a destructive one. */
  actions: AlertDialogAction[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  platform?: Platform;
};

export function AlertDialog({ trigger, title, message, actions, open, onOpenChange, platform }: AlertDialogProps) {
  const os = usePlatform(platform);
  const stacked = os === 'ios' && actions.length > 2;
  // Cancel leads a row and ends a stack.
  const ordered = [...actions].sort((a, b) => (Number(b.role === 'cancel') - Number(a.role === 'cancel')) * (stacked ? -1 : 1));
  return (
    <Base.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal>
        <Base.Backdrop className="ds-alertdialog-backdrop" />
        <Base.Popup className="ds-alertdialog ds-text-body" data-platform={os}>
          <div className="ds-alertdialog-text">
            <Base.Title className="ds-alertdialog-title">{title}</Base.Title>
            {message && <Base.Description className="ds-alertdialog-message">{message}</Base.Description>}
          </div>
          <div className="ds-alertdialog-actions" data-stacked={stacked || undefined}>
            {ordered.map((a) => (
              <Base.Close key={a.label} className="ds-alertdialog-button ds-focusable" data-role={a.role ?? 'default'} onClick={a.onSelect}>
                {a.label}
              </Base.Close>
            ))}
          </div>
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}
