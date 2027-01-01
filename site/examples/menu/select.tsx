import { useState } from 'react';
import { Button, Menu } from '../../../src';

export default function Example() {
  const [sort, setSort] = useState('Name');
  return (
    <div className="stack">
      <Menu
        trigger={<Button variant="secondary">Sort by</Button>}
        groups={[['Name', 'Date'].map((label) => ({ label, onSelect: () => setSort(label) }))]}
      />
      <span>Sorted by {sort}</span>
    </div>
  );
}
