import { Toast as BaseToast } from '@base-ui/react/toast';
import type { ReactNode } from 'react';
import { AlertIcon, CheckIcon, CloseIcon } from '../../utils/icons';
import './toast.css';

export type ToastVariant = 'default' | 'success' | 'destructive';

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
    toast: ({ title, description, variant = 'default', timeout, action }: ToastOptions) =>
      manager.add({
        title,
        description,
        type: variant,
        timeout,
        priority: variant === 'destructive' ? 'high' : 'low',
        actionProps: action ? { children: action.label, onClick: action.onClick } : undefined,
      }),
    dismiss: manager.close,
  };
}

function ToastList() {
  const { toasts } = BaseToast.useToastManager();
  return toasts.map((toast) => (
    <BaseToast.Root key={toast.id} toast={toast} className="ds-toast ds-text-body" swipeDirection={['right', 'down']}>
      {toast.type === 'success' && <CheckIcon className="ds-icon ds-toast-icon" />}
      {toast.type === 'destructive' && <AlertIcon className="ds-icon ds-toast-icon" />}
      <BaseToast.Content className="ds-toast-content">
        <BaseToast.Title className="ds-toast-title ds-text-label" />
        <BaseToast.Description className="ds-toast-description" />
        <BaseToast.Action className="ds-toast-action ds-focusable ds-text-label" />
      </BaseToast.Content>
      <BaseToast.Close className="ds-toast-close ds-focusable" aria-label="Dismiss">
        <CloseIcon />
      </BaseToast.Close>
    </BaseToast.Root>
  ));
}
