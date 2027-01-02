import { Toast as BaseToast } from '@base-ui/react/toast';
import type { ReactNode } from 'react';
import { CloseIcon, ErrorFilledIcon, InfoFilledIcon, SuccessFilledIcon, WarningFilledIcon } from '../../utils/icons';
import './toast.css';

export type ToastVariant = 'default' | 'info' | 'success' | 'warning' | 'destructive' | 'loading';

export type ToastOptions = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Milliseconds before auto-dismiss. 0 keeps it until dismissed. */
  timeout?: number;
  action?: { label: string; onClick: () => void };
};

/** Mount once, near the root of the app. */
export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <BaseToast.Provider limit={3}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className="ds-toast-viewport">
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

export function useToast() {
  const manager = BaseToast.useToastManager();
  return {
    toast: ({ title, description, variant = 'default', timeout, action }: ToastOptions) => {
      // Using the action answers the toast, so it closes instead of covering what comes next.
      const id: string = manager.add({
        title,
        description,
        type: variant,
        timeout,
        priority: variant === 'destructive' ? 'high' : 'low',
        actionProps: action ? { children: action.label, onClick: () => { action.onClick(); manager.close(id); } } : undefined,
      });
      return id;
    },
    /** Replace a toast in place, typically a `loading` one once the work finishes. */
    update: (id: string, { title, description, variant = 'default', timeout }: ToastOptions) =>
      manager.update(id, { title, description, type: variant, timeout: timeout ?? 5000 }),
    dismiss: manager.close,
  };
}

function ToastList() {
  const { toasts } = BaseToast.useToastManager();
  return toasts.map((toast) => (
    <BaseToast.Root key={toast.id} toast={toast} data-sticky={toast.timeout === 0 || undefined} className="ds-toast ds-text-body" swipeDirection={['right', 'down', 'up']}>
      {toast.type === 'loading' && <span className="ds-toast-spinner" aria-hidden="true" />}
      {toast.type === 'info' && <InfoFilledIcon className="ds-toast-icon" />}
      {toast.type === 'success' && <SuccessFilledIcon className="ds-toast-icon" />}
      {toast.type === 'warning' && <WarningFilledIcon className="ds-toast-icon" />}
      {toast.type === 'destructive' && <ErrorFilledIcon className="ds-toast-icon" />}
      <BaseToast.Content className="ds-toast-content">
        <BaseToast.Title className="ds-toast-title ds-text-label-sm" />
        <BaseToast.Description className="ds-toast-description ds-text-meta" />
      </BaseToast.Content>
      <BaseToast.Action className="ds-toast-action ds-focusable ds-text-label-sm" />
      <BaseToast.Close className="ds-toast-close ds-focusable" aria-label="Dismiss">
        <CloseIcon />
      </BaseToast.Close>
    </BaseToast.Root>
  ));
}
