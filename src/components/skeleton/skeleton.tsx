import type { CSSProperties } from 'react';
import { cx } from '../../utils/cx';
import './skeleton.css';

export type SkeletonProps = {
  /** Match the thing being loaded. */
  shape?: 'text' | 'block' | 'circle';
  /** Number of text lines; the last one is shorter. */
  lines?: number;
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  className?: string;
};

/** Decorative. Put `aria-busy` on the region that is loading. */
export function Skeleton({ shape = 'text', lines = 1, width, height, className }: SkeletonProps) {
  if (shape === 'text' && lines > 1) {
    return (
      <span className={cx('ds-skeleton-lines', className)} style={{ width }} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => <span key={i} className="ds-skeleton" data-shape="text" />)}
      </span>
    );
  }
  return <span className={cx('ds-skeleton', className)} data-shape={shape} style={{ width, height: height ?? (shape === 'circle' ? width : undefined) }} aria-hidden="true" />;
}
