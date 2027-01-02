import { useState, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../utils/cx';
import { CheckIcon, CopyIcon, WrapIcon } from '../../utils/icons';
import './code-block.css';

export type CodeBlockProps = Omit<ComponentPropsWithoutRef<'figure'>, 'children'> & {
  code: string;
  /** File name or language, shown in the header. */
  title?: string;
  /** Numbers each line. */
  lineNumbers?: boolean;
  /** Line numbers, from 1, to mark. */
  marks?: { added?: number[]; removed?: number[]; highlighted?: number[] };
  /** Long blocks show this many lines and an expand control. */
  collapsedLines?: number;
};

export function CodeBlock({ code, title, lineNumbers, marks, collapsedLines, className, ...props }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [wrap, setWrap] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const lines = code.replace(/\n$/, '').split('\n');
  const collapsible = collapsedLines !== undefined && lines.length > collapsedLines;
  const shown = collapsible && !expanded ? lines.slice(0, collapsedLines) : lines;
  const mark = (n: number) => (marks?.added?.includes(n) ? 'added' : marks?.removed?.includes(n) ? 'removed' : marks?.highlighted?.includes(n) ? 'highlighted' : undefined);
  const copy = async () => {
    try {
      // Removed lines are history: do not hand them to the person's clipboard.
      await navigator.clipboard.writeText(lines.filter((_, i) => mark(i + 1) !== 'removed').join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <figure {...props} className={cx('ds-code', className)}>
      <div className="ds-code-header">
        <figcaption className="ds-code-title">{title ?? 'Code'}</figcaption>
        <button type="button" className="ds-code-action ds-focusable" aria-label="Wrap lines" aria-pressed={wrap} onClick={() => setWrap(!wrap)}><WrapIcon /></button>
        <button type="button" className="ds-code-action ds-focusable" aria-label="Copy code" onClick={copy}>{copied ? <CheckIcon /> : <CopyIcon />}</button>
        <span role="status" className="ds-code-status">{copied ? 'Copied' : ''}</span>
      </div>
      <pre className="ds-code-body ds-focusable" tabIndex={0} aria-label={title ?? 'Code'} data-wrap={wrap || undefined} data-numbers={lineNumbers || undefined}>
        <code>
          {shown.map((line, i) => (
            <span key={i} className="ds-code-line" data-mark={mark(i + 1)}>
              {lineNumbers && <span className="ds-code-number" aria-hidden="true">{i + 1}</span>}
              <span className="ds-code-text">{line || ' '}</span>
            </span>
          ))}
        </code>
      </pre>
      {collapsible && (
        <button type="button" className="ds-code-expand ds-focusable" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show less' : `Show all ${lines.length} lines`}
        </button>
      )}
    </figure>
  );
}
