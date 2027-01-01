import { useState } from 'react';
import { highlight } from 'sugar-high';
import { Button, SegmentedControl, Tooltip, useToast } from '../src';
import { CopyIcon } from './icons';

export function useCopy() {
  const { toast } = useToast();
  return (text: string, what: string) =>
    navigator.clipboard.writeText(text).then(
      () => toast({ title: `${what} copied`, variant: 'success' }),
      () => toast({ title: 'Could not copy', variant: 'destructive' }),
    );
}

const LIMIT = 14;
const managers = { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add', bun: 'bun add' };

export function Code({ code, label, language }: { code: string; label?: string; language?: string }) {
  const [manager, setManager] = useState<keyof typeof managers>('npm');
  const install = code.startsWith('npm install ');
  const text = code.trimEnd().replace(/^npm install /, `${managers[manager]} `);
  const lines = text.split('\n').length;
  const [open, setOpen] = useState(false);
  const copy = useCopy();
  const collapsible = lines > LIMIT + 4;
  const name = label ?? (language === 'bash' ? 'Terminal' : language ? language.toUpperCase() : 'Example.tsx');
  return (
    <div className="code" data-collapsed={(collapsible && !open) || undefined}>
      <div className="code-head">
        {install ? (
          <SegmentedControl size="sm" aria-label="Package manager" value={manager} onValueChange={(v) => setManager(v as keyof typeof managers)} options={Object.keys(managers).map((m) => ({ value: m, label: m }))} />
        ) : (
          <span className="code-name">{name}</span>
        )}
        <Tooltip content="Copy code">
          <Button variant="ghost" size="sm" className="icon-button" aria-label="Copy code" onClick={() => copy(text, 'Code')}><CopyIcon /></Button>
        </Tooltip>
      </div>
      <div className="code-body">
        <pre tabIndex={0} data-numbers={lines > 2 || undefined}>
          {/* sugar-high escapes the source before wrapping tokens in spans. */}
          <code dangerouslySetInnerHTML={{ __html: highlight(text) }} />
        </pre>
        {collapsible && (
          <div className="code-more">
            <Button variant="secondary" size="sm" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? 'Show less' : `Show all ${lines} lines`}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
