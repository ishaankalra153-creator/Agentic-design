import { useState } from 'react';
import { Button, Tree, type TreeNode } from '../../../src';

const items: TreeNode[] = [
  { id: 'guides', label: 'Guides', children: [{ id: 'g1', label: 'Custom domains' }, { id: 'g2', label: 'Analytics' }, { id: 'g3', label: 'Redirects' }] },
  { id: 'api', label: 'API reference', children: [{ id: 'a1', label: 'Authentication' }, { id: 'a2', label: 'Errors' }] },
];

export default function Example() {
  const [checked, setChecked] = useState(['g2']);
  return (
    <div className="col">
      <Tree label="Pages to export" items={items} checkable defaultExpanded={['guides', 'api']} checked={checked} onCheckedChange={setChecked} />
      <Button disabled={checked.length === 0}>Export {checked.length} pages</Button>
    </div>
  );
}
