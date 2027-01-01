import { useState } from 'react';
import { Button, Menu } from '../../../src';

export default function Example() {
  const [shown, setShown] = useState(['Assignee', 'Priority']);
  const [sort, setSort] = useState('Priority');
  const toggle = (name: string) => setShown((all) => (all.includes(name) ? all.filter((x) => x !== name) : [...all, name]));
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Sprint 14</span><span className="muted small">18 issues</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Offline receipts fail to open</span><span className="muted small">MOB-412 · Marcus Chen</span></span><span className="num">5 pts</span></li>
        <li className="item"><span className="item-main"><span className="item-title">Fare breakdown on summary</span><span className="muted small">MOB-398 · Elena Voss</span></span><span className="num">3 pts</span></li>
      </ul>
      <div className="app-foot">
        <div className="col">
          <Menu
            trigger={<Button variant="secondary">Display</Button>}
            groups={[
              { label: 'Columns', items: ['Assignee', 'Priority', 'Due date'].map((n) => ({ label: n, checked: shown.includes(n), onSelect: () => toggle(n) })) },
              { label: 'Order by', items: ['Priority', 'Updated'].map((n) => ({ label: n, checked: sort === n, onSelect: () => setSort(n) })) },
            ]}
          />
          <span className="muted small">Showing {shown.join(', ') || 'titles only'} · by {sort.toLowerCase()}</span>
        </div>
      </div>
    </div>
  );
}
