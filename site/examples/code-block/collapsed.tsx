import { CodeBlock } from '../../../src';

const code = Array.from({ length: 24 }, (_, i) => `--ds-space-${i + 1}: ${(i + 1) * 4}px;`).join('\n');

export default function Example() {
  return <CodeBlock title="spacing.css" code={code} collapsedLines={6} />;
}
