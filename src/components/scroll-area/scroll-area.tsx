import { ScrollArea as Base } from '@base-ui/react/scroll-area';
import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './scroll-area.css';

export type ScrollAreaProps = {
  children: ReactNode;
  /** Names the scrolling region for screen readers. */
  label: string;
  orientation?: 'vertical' | 'horizontal' | 'both';
  /** Fades the edge that has more content beyond it. */
  fade?: boolean;
  /** Height at which vertical scrolling starts, as a CSS length. */
  maxHeight?: CSSProperties['maxHeight'];
  className?: string;
};

export function ScrollArea({ children, label, orientation = 'vertical', fade, maxHeight, className }: ScrollAreaProps) {
  return (
    <Base.Root className={cx('ds-scroll', className)} data-orientation={orientation} data-fade={fade ? '' : undefined}>
      <Base.Viewport className="ds-scroll-viewport ds-focusable" role="region" aria-label={label} style={{ maxHeight }}>
        <Base.Content className="ds-scroll-content">{children}</Base.Content>
      </Base.Viewport>
      {orientation !== 'horizontal' && <Base.Scrollbar orientation="vertical" className="ds-scroll-bar"><Base.Thumb className="ds-scroll-thumb" /></Base.Scrollbar>}
      {orientation !== 'vertical' && <Base.Scrollbar orientation="horizontal" className="ds-scroll-bar"><Base.Thumb className="ds-scroll-thumb" /></Base.Scrollbar>}
    </Base.Root>
  );
}
