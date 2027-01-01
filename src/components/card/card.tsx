import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './card.css';

type Div = ComponentPropsWithoutRef<'div'>;

export type CardProps = ComponentPropsWithoutRef<'article'> & {
  /** `outlined` is the default; `raised` adds elevation for content above the page. */
  variant?: 'outlined' | 'raised';
  /** The card holds a single link or button that covers it. Adds hover and focus treatment. */
  interactive?: boolean;
  /** Marks the chosen card in a set. */
  selected?: boolean;
};

export function Card({ variant = 'outlined', interactive, selected, className, ...props }: CardProps) {
  return <article {...props} data-variant={variant} data-interactive={interactive || undefined} data-selected={selected || undefined} className={cx('ds-card ds-text-body', className)} />;
}
export type CardTitleProps = ComponentPropsWithoutRef<'h3'> & {
  /** Heading level that fits the page outline. */
  as?: 'h2' | 'h3' | 'h4';
};
export function CardTitle({ as: Heading = 'h3', className, ...props }: CardTitleProps) {
  return <Heading {...props} className={cx('ds-card-title', className)} />;
}
export function CardDescription({ className, ...props }: ComponentPropsWithoutRef<'p'>) {
  return <p {...props} className={cx('ds-card-description', className)} />;
}
export function CardFooter({ className, ...props }: Div) {
  return <div {...props} className={cx('ds-card-footer', className)} />;
}

export type CardHeaderProps = Div & {
  /** A badge, menu or small button held at the end of the header. */
  action?: ReactNode;
};
export function CardHeader({ action, className, children, ...props }: CardHeaderProps) {
  return (
    <div {...props} className={cx('ds-card-header', className)}>
      <div className="ds-card-heading">{children}</div>
      {action && <div className="ds-card-action">{action}</div>}
    </div>
  );
}
