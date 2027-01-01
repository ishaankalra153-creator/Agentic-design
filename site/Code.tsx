import { useState } from 'react';
import { highlight } from 'sugar-high';
import { Button, useToast } from '../src';

export function useCopy() {
  const { toast } = useToast();
  return (text: string, what: string) =>
    navigator.clipboard.writeText(text).then(
      () => toast({ title: `${what} copied`, variant: 'success' }),
      () => toast({ title: 'Could not copy', variant: 'destructive' }),
    );
}

const LIMIT = 12;

export function Code({ code }: { code: string }) {
  const text = code.trimEnd();
  const lines = text.split('\n').length;
  const [open, setOpen] = useState(false);
  const copy = useCopy();
  const collapsible = lines > LIMIT + 4;
  return (
    <div className="code" data-collapsed={(collapsible && !open) || undefined}>
      <Button variant="ghost" size="sm" className="code-copy" onClick={() => copy(text, 'Code')}>Copy</Button>
      <pre tabIndex={0}>
        {/* sugar-high escapes the source before wrapping tokens in spans. */}
        <code dangerouslySetInnerHTML={{ __html: highlight(text) }} />
      </pre>
      {collapsible && (
        <Button variant="ghost" size="sm" className="code-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Show less' : `Show all ${lines} lines`}
        </Button>
      )}
    </div>
  );
}
