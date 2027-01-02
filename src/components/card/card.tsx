import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './card.css';

type Div = ComponentPropsWithoutRef<'div'>;

export type CardProps = ComponentPropsWithoutRef<'article'> & {
  /** `outlined` is the default; `raised` adds elevation; `plain` is a tinted block with no ring. */
  variant?: 'outlined' | 'raised' | 'plain';
  /** `horizontal` puts `CardMedia` or `CardIcon` beside the text. */
  orientation?: 'vertical' | 'horizontal';
  /** The card holds a single link or button that covers it. Adds hover and focus treatment. */
  interactive?: boolean;
  /** Marks the chosen card in a set. */
  selected?: boolean;
};

export function Card({ variant = 'outlined', orientation = 'vertical', interactive, selected, className, ...props }: CardProps) {
  return <article {...props} data-variant={variant} data-orientation={orientation} data-interactive={interactive || undefined} data-selected={selected || undefined} className={cx('ds-card ds-text-body', className)} />;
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
export function CardIcon({ className, ...props }: ComponentPropsWithoutRef<'span'>) {
  return <span aria-hidden="true" {...props} className={cx('ds-card-icon', className)} />;
}
/** A picture that bleeds to the card's edges. Put it first. */
export function CardMedia({ className, ...props }: Div) {
  return <div {...props} className={cx('ds-card-media', className)} />;
}

export type CardGroupProps = Div & {
  /** Most cards in a row. Fewer fit when space runs out. */
  columns?: 1 | 2 | 3 | 4;
  /** Makes one surface divided by hairlines, for a set that reads as a single object. */
  joined?: boolean;
};
export function CardGroup({ columns = 2, joined, className, ...props }: CardGroupProps) {
  return (
    <div className={cx('ds-card-group', className)} data-columns={columns} data-joined={joined || undefined}>
      <div {...props} className="ds-card-grid" />
    </div>
  );
}
