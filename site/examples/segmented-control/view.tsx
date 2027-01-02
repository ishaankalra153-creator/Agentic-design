import { useState } from 'react';
import { Badge, SegmentedControl } from '../../../src';

const issues = [['Offline receipts', 'In progress'], ['Fare breakdown', 'In review'], ['Map tiles', 'Backlog']];

export default function Example() {
  const [view, setView] = useState('list');
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Sprint 14</span><SegmentedControl size="sm" aria-label="View" value={view} onValueChange={setView} options={[{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }]} /></div>
      {view === 'list' ? (
        <ul className="items">{issues.map(([t, s]) => <li className="item" key={t}><span className="item-main"><span className="item-title">{t}</span></span><Badge size="sm">{s}</Badge></li>)}</ul>
      ) : (
        <div className="app-body"><div className="cols">{issues.map(([t, s]) => <div className="col" key={t}><span className="muted small">{s}</span><strong>{t}</strong></div>)}</div></div>
      )}
    </div>
  );
}
