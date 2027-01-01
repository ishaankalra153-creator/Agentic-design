import type { ComponentType } from 'react';
import { Button, Tabs, useToast } from '../../src';

const modules = import.meta.glob<{ default: ComponentType }>('../demos/*.tsx', { eager: true });
const sources = import.meta.glob<string>('../demos/*.tsx', { query: '?raw', import: 'default', eager: true });

export function ComponentDemo({ name }: { name: string }) {
  const key = `../demos/${name}.tsx`;
  const Demo = modules[key]!.default;
  const code = sources[key]!;
  const { toast } = useToast();
  const copy = () =>
    navigator.clipboard.writeText(code).then(
      () => toast({ title: 'Code copied', variant: 'success' }),
      () => toast({ title: 'Could not copy', variant: 'destructive' }),
    );
  return (
    <Tabs
      key={name}
      aria-label="Example"
      items={[
        { value: 'preview', label: 'Preview', content: <div className="preview"><Demo /></div> },
        {
          value: 'code',
          label: 'Code',
          content: (
            <div className="code">
              <Button variant="secondary" size="sm" onClick={copy}>Copy code</Button>
              <pre tabIndex={0}><code>{code}</code></pre>
            </div>
          ),
        },
      ]}
    />
  );
}
