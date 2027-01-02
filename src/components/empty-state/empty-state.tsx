import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './empty-state.css';

export type EmptyStateProps = {
  /** Says what is empty. */
  title: ReactNode;
  /** Says why, or what to do. */
  description?: ReactNode;
  /** 16px decorative icon. */
  icon?: ReactNode;
  /** One primary action, optionally one secondary. */
  actions?: ReactNode;
  headingLevel?: 2 | 3 | 4;
  size?: 'sm' | 'md';
  /** `success` for confirmations: a filled mark, and the message is announced. */
  tone?: 'neutral' | 'success';
  className?: string;
};

export function EmptyState({ title, description, icon, actions, headingLevel = 3, size = 'md', tone = 'neutral', className }: EmptyStateProps) {
  const Heading = `h${headingLevel}` as 'h3';
  return (
    <div className={cx('ds-empty ds-text-body', className)} data-size={size} data-tone={tone} role={tone === 'success' ? 'status' : undefined}>
      {icon && <span className="ds-empty-icon" aria-hidden="true">{icon}</span>}
      <Heading className="ds-empty-title ds-text-label">{title}</Heading>
      {description && <p className="ds-empty-description">{description}</p>}
      {actions && <div className="ds-empty-actions">{actions}</div>}
    </div>
  );
}
