import { useState } from 'react';
import { Badge, Tree, type TreeNode } from '../../../src';

const changed = <Badge size="sm" variant="warning" icon={null}>Edited</Badge>;
const items: TreeNode[] = [
  { id: 'guides', label: 'guides', children: [
    { id: 'quickstart', label: 'quickstart.mdx' },
    { id: 'domains', label: 'custom-domains.mdx', end: changed },
    { id: 'auth', label: 'authentication', children: [
      { id: 'sso', label: 'single-sign-on.mdx', end: <Badge size="sm" variant="success" icon={null}>New</Badge> },
      { id: 'tokens', label: 'api-tokens.mdx' },
    ] },
  ] },
  { id: 'api', label: 'api-reference', children: [{ id: 'errors', label: 'errors.mdx' }] },
  { id: 'assets', label: 'assets', loading: true, children: [] },
  { id: 'config', label: 'docs.json' },
  { id: 'lock', label: 'deploy.lock', disabled: true },
];

export default function Example() {
  const [file, setFile] = useState('domains');
  return (
    <div className="app" data-width="sm">
      <div className="app-head"><span className="app-title">Files</span><span className="note">main</span></div>
      <div className="app-body"><Tree label="Project files" items={items} defaultExpanded={['guides', 'auth']} selected={file} onSelectedChange={setFile} /></div>
    </div>
  );
}
