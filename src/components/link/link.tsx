import { useRender } from '@base-ui/react/use-render';
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { ExternalIcon } from '../../utils/icons';
import './link.css';

export type LinkProps = ComponentPropsWithoutRef<'a'> & {
  /** `inline` sits in a sentence, `standalone` on its own line, `muted` in quiet places such as footers. */
  variant?: 'inline' | 'standalone' | 'muted';
  /** Opens in a new tab, adds an icon and says so to screen readers. */
  external?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** Replaces the `a`, for a router link. */
  render?: ReactElement<Record<string, unknown>>;
};

export function Link({ variant = 'inline', external, iconStart, iconEnd, render, className, children, ...props }: LinkProps) {
  return useRender({
    render: render ?? <a />,
    props: {
      ...(external ? { target: '_blank', rel: 'noreferrer' } : null),
      ...props,
      className: cx('ds-link ds-focusable', className),
      'data-variant': variant,
      children: (
        <>
          {iconStart}
          {children}
          {iconEnd ?? (external && <ExternalIcon />)}
          {external && <span className="ds-link-hidden"> (opens in a new tab)</span>}
        </>
      ),
    },
  });
}
