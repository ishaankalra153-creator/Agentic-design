import type { ComponentType } from 'react';
import { Code } from './Code';
import { tokenRows } from './expand.mjs';
import { read } from './registry';

const examples = import.meta.glob<{ default: ComponentType }>('./examples/**/*.tsx', { eager: true });

export function Example({ id }: { id: string }) {
  const Demo = examples[`./examples/${id}.tsx`]!.default;
  return (
    <div className="example">
      <div className="canvas"><Demo /></div>
      <Code label={`${id}.tsx`} code={read(`site/examples/${id}.tsx`).replace(/'\.\.\/\.\.\/\.\.\/src'/g, "'agentic-design'")} />
    </div>
  );
}

export function TokenTable({ name }: { name: string }) {
  return (
    <div className="table-scroll tall" tabIndex={0}>
      <table>
        <thead><tr><th>Variable</th><th>Points to</th></tr></thead>
        <tbody>
          {tokenRows(JSON.parse(read(`tokens/component/${name}.json`))).map(([variable, value]) => (
            <tr key={variable}>
              <td><code>{variable}</code></td>
              <td>
                {String(value).startsWith('color.') && <span className="dot-swatch" style={{ background: `var(${variable})` }} />}
                {String(value).startsWith('shadow.') && <span className="dot-shadow" style={{ boxShadow: `var(${variable})` }} />}
                <code>{value}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
