import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../utils/cx';
import './card.css';

type Div = ComponentPropsWithoutRef<'div'>;

export type CardProps = ComponentPropsWithoutRef<'article'> & {
  /** `outlined` is the default; `raised` adds elevation for content above the page. */
  variant?: 'outlined' | 'raised';
};

export function Card({ variant = 'outlined', className, ...props }: CardProps) {
  return <article {...props} data-variant={variant} className={cx('ds-card ds-text-body', className)} />;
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
