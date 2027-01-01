import { useId, useState } from 'react';
import { highlight } from 'sugar-high';
import { Button, SegmentedControl, Tooltip, useToast } from '../src';
import { CopyIcon } from './icons';
import { ChevronIcon } from '../src/utils/icons';

export function useCopy() {
  const { toast } = useToast();
  return (text: string, what: string) =>
    navigator.clipboard.writeText(text).then(
      () => toast({ title: `${what} copied`, variant: 'success' }),
      () => toast({ title: 'Could not copy', variant: 'destructive' }),
    );
}

const managers = { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add', bun: 'bun add' };

export function Code({ code, label, language }: { code: string; label?: string; language?: string }) {
  const [manager, setManager] = useState<keyof typeof managers>('npm');
  const install = code.startsWith('npm install ');
  const text = code.trimEnd().replace(/^npm install /, `${managers[manager]} `);
  const lines = text.split('\n').length;
  // Install commands are the content of their page; every other block waits to be asked for.
  const [open, setOpen] = useState(language === 'bash');
  const copy = useCopy();
  const id = useId();
  const name = label ?? (language === 'bash' ? 'Terminal' : language ? language.toUpperCase() : 'Example.tsx');
  return (
    <div className="code" data-open={open || undefined}>
      <div className="code-head">
        {install ? (
          <SegmentedControl size="sm" aria-label="Package manager" value={manager} onValueChange={(v) => setManager(v as keyof typeof managers)} options={Object.keys(managers).map((m) => ({ value: m, label: m }))} />
        ) : (
          <button type="button" className="code-toggle ds-focusable" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            <ChevronIcon />
            {open ? 'Hide code' : 'Show code'}
            <span className="code-name">{name}</span>
          </button>
        )}
        <Tooltip content="Copy code">
          <Button variant="ghost" size="sm" className="icon-button" aria-label="Copy code" onClick={() => copy(text, 'Code')}><CopyIcon /></Button>
        </Tooltip>
      </div>
      <div className="code-body" id={id} hidden={!open}>
        {/className="(app|narrow|items|item|cols|col|cluster|spread|phone)[ "]/.test(text) && (
          <p className="code-note">Layout class names such as <code>app</code> and <code>item</code> belong to this docs site. Use your own layout styles.</p>
        )}
        <pre tabIndex={0} data-numbers={lines > 2 || undefined}>
          {/* sugar-high escapes the source before wrapping tokens in spans. */}
          <code dangerouslySetInnerHTML={{ __html: highlight(text) }} />
        </pre>
      </div>
    </div>
  );
}
