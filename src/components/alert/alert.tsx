import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { CloseIcon, ErrorSolidIcon, InfoSolidIcon, NeutralSolidIcon, SuccessSolidIcon, WarningSolidIcon } from '../../utils/icons';
import { Spinner } from '../spinner';
import './alert.css';

export type AlertProps = Omit<ComponentPropsWithoutRef<'div'>, 'title'> & {
  variant?: 'neutral' | 'info' | 'success' | 'warning' | 'destructive';
  /** `banner` runs edge to edge across a page or panel, with square corners. */
  layout?: 'default' | 'banner';
  title: ReactNode;
  /** Replaces the tone icon. `null` removes it. */
  icon?: ReactNode;
  /** Puts a spinner in the icon slot while work is running. */
  loading?: boolean;
  /** One or two follow-up controls, usually small Buttons. */
  action?: ReactNode;
  /** Adds a dismiss button. You remove the alert in the handler. */
  onDismiss?: () => void;
};

const icons = { neutral: NeutralSolidIcon, info: InfoSolidIcon, success: SuccessSolidIcon, warning: WarningSolidIcon, destructive: ErrorSolidIcon };

export function Alert({ variant = 'info', layout = 'default', title, icon, loading, action, onDismiss, className, children, ...props }: AlertProps) {
  const Icon = icons[variant];
  const mark = loading ? <Spinner size="md" /> : icon === undefined ? <Icon /> : icon;
  return (
    <div role={variant === 'destructive' ? 'alert' : 'note'} {...props} data-variant={variant} data-layout={layout} className={cx('ds-alert ds-text-body', className)}>
      {mark && <span className="ds-alert-icon" aria-hidden="true">{mark}</span>}
      <div className="ds-alert-body">
        <div className="ds-alert-title ds-text-label">{title}</div>
        {children && <div className="ds-alert-description">{children}</div>}
        {action && <div className="ds-alert-actions">{action}</div>}
      </div>
      {onDismiss && (
        <button type="button" className="ds-alert-dismiss ds-focusable" aria-label="Dismiss" onClick={onDismiss}>
          <CloseIcon />
        </button>
      )}
    </div>
  );
}
