import { useState } from 'react';
import { Tree, type TreeNode } from '../../../src';

const items: TreeNode[] = [
  { id: 'guides', label: 'Guides', end: 3, children: [
    { id: 'quickstart', label: 'quickstart.mdx' },
    { id: 'domains', label: 'custom-domains.mdx' },
    { id: 'redirects', label: 'redirects.mdx' },
  ] },
  { id: 'api', label: 'API reference', end: 2, children: [
    { id: 'auth', label: 'authentication.mdx' },
    { id: 'errors', label: 'errors.mdx' },
  ] },
  { id: 'config', label: 'docs.json' },
  { id: 'lock', label: 'deploy.lock', disabled: true },
];

export default function Example() {
  const [file, setFile] = useState('domains');
  return (
    <div className="col">
      <Tree label="Project files" items={items} defaultExpanded={['guides']} selected={file} onSelectedChange={setFile} />
    </div>
  );
}
