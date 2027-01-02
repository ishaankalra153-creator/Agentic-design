import { useState } from 'react';
import { Button, Menu } from '../../../src';

export default function Example() {
  const [sort, setSort] = useState('updated');
  return (
    <Menu
      trigger={<Button variant="secondary">View options</Button>}
      groups={[
        { label: 'Sort by', value: sort, onValueChange: setSort, choices: [{ value: 'updated', label: 'Last updated' }, { value: 'priority', label: 'Priority' }] },
        [{ label: 'Export', items: [{ label: 'CSV file' }, { label: 'PDF' }] }, { label: 'Copy link', shortcut: '⌘L' }],
        [{ label: 'Delete view', variant: 'destructive' }],
      ]}
    />
  );
}
