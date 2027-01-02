import { CodeBlock } from '../../../src';

const code = `import { Button } from 'agentic-design';

export function Publish() {
  return <Button variant="primary">Save</Button>;
  return <Button shortcut={['⌘', 'S']}>Publish</Button>;
}`;

export default function Example() {
  return <CodeBlock title="publish.tsx" code={code} lineNumbers marks={{ removed: [4], added: [5], highlighted: [1] }} />;
}
