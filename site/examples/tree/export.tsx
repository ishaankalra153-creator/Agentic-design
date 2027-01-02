import { useState } from 'react';
import { Button, Tree, type TreeNode } from '../../../src';

const items: TreeNode[] = [
  { id: 'guides', label: 'Guides', end: 3, children: [{ id: 'g1', label: 'Custom domains' }, { id: 'g2', label: 'Analytics' }, { id: 'g3', label: 'Redirects' }] },
  { id: 'api', label: 'API reference', end: 2, children: [{ id: 'a1', label: 'Authentication' }, { id: 'a2', label: 'Errors' }] },
];

export default function Example() {
  const [checked, setChecked] = useState(['g2']);
  const n = checked.length;
  return (
    <div className="app" data-width="sm">
      <div className="app-head"><span className="app-title">Export pages</span><span className="note">{n} selected</span></div>
      <div className="app-body"><Tree label="Pages to export" items={items} checkable defaultExpanded={['guides', 'api']} checked={checked} onCheckedChange={setChecked} /></div>
      <div className="app-foot"><span /><span className="actions"><Button variant="ghost" size="sm" disabled={!n} onClick={() => setChecked([])}>Clear</Button><Button size="sm" disabled={!n}>{n === 1 ? 'Export 1 page' : `Export ${n} pages`}</Button></span></div>
    </div>
  );
}
