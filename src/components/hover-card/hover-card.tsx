import { PreviewCard as Base } from '@base-ui/react/preview-card';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './hover-card.css';

export type HoverCardProps = {
  /** Where the link goes. */
  href: string;
  /** The link text. */
  children: ReactNode;
  /** The preview. Keep it short and free of controls. */
  content: ReactNode;
  side?: 'top' | 'bottom';
  className?: string;
};

export function HoverCard({ href, children, content, side = 'bottom', className }: HoverCardProps) {
  return (
    <Base.Root>
      <Base.Trigger href={href} className={cx('ds-hover-card-trigger ds-focusable', className)}>{children}</Base.Trigger>
      <Base.Portal>
        <Base.Positioner className="ds-hover-card-positioner" side={side} sideOffset={8}>
          <Base.Popup className="ds-hover-card ds-text-body">{content}</Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
