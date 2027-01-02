import { useCallback, useState, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../utils/cx';
import './middle-truncate.css';

export type MiddleTruncateProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  text: string;
  /** Characters always kept at the end. */
  tail?: number;
};

/** The longest start that fits before an ellipsis and the kept end. */
function fit(text: string, tail: number, width: number, measure: (s: string) => number) {
  if (measure(text) <= width + 0.5) return text;
  const end = tail > 0 ? text.slice(-tail) : '';
  let low = 1;
  let high = Math.max(1, text.length - end.length - 1);
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (measure(`${text.slice(0, mid)}…${end}`) <= width) low = mid;
    else high = mid - 1;
  }
  return `${text.slice(0, low)}…${end}`;
}

/** Cuts the middle of one line, so the start and the file type or ID at the end stay readable. */
export function MiddleTruncate({ text, tail = 8, className, ...props }: MiddleTruncateProps) {
  const [shown, setShown] = useState(text);
  const ref = useCallback((el: HTMLSpanElement | null) => {
    if (!el) return;
    const ctx = document.createElement('canvas').getContext('2d');
    const update = () => {
      if (!ctx) return;
      const style = getComputedStyle(el);
      ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const spacing = parseFloat(style.letterSpacing) || 0;
      setShown(fit(text, tail, el.getBoundingClientRect().width, (s) => ctx.measureText(s).width + spacing * s.length));
    };
    const watch = new ResizeObserver(update);
    watch.observe(el);
    // A web font that arrives late changes every width.
    document.fonts?.ready.then(update);
    return () => watch.disconnect();
  }, [text, tail]);

  return (
    <span title={text} {...props} ref={ref} className={cx('ds-truncate', className)}>
      {/* Holds the natural width, so the line can grow again when there is room. */}
      <span className="ds-truncate-sizer" aria-hidden="true">{text}</span>
      <span className="ds-truncate-shown" aria-hidden="true">{shown}</span>
      <span className="ds-truncate-full">{text}</span>
    </span>
  );
}
