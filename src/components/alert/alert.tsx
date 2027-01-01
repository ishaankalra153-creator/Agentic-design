import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { AlertIcon, CheckIcon, CloseIcon, InfoIcon, WarningIcon } from '../../utils/icons';
import './alert.css';

export type AlertProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & {
  variant?: 'neutral' | 'info' | 'success' | 'warning' | 'destructive';
  title: ReactNode;
  /** One follow-up control, usually a small Button. */
  action?: ReactNode;
  /** Adds a dismiss button. You remove the alert in the handler. */
  onDismiss?: () => void;
};

const icons = { neutral: InfoIcon, info: InfoIcon, success: CheckIcon, warning: WarningIcon, destructive: AlertIcon };

export function Alert({ variant = 'info', title, action, onDismiss, className, children, ...props }: AlertProps) {
  const Icon = icons[variant];
  return (
    <div role={variant === 'destructive' ? 'alert' : 'note'} {...props} data-variant={variant} className={cx('ds-alert ds-text-body', className)}>
      <span className="ds-alert-icon"><Icon /></span>
      <div className="ds-alert-body">
        <div className="ds-text-label">{title}</div>
        {children && <div className="ds-alert-description">{children}</div>}
      </div>
      {action}
      {onDismiss && (
        <button type="button" className="ds-alert-dismiss ds-focusable" aria-label="Dismiss" onClick={onDismiss}>
          <CloseIcon />
        </button>
      )}
    </div>
  );
}
