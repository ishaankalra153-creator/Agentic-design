import { useState } from 'react';
import { Tabs } from '../../../src';

export default function Example() {
  const [tab, setTab] = useState('activity');
  const items = [
    { value: 'overview', label: 'Overview', content: 'A summary of the project.' },
    { value: 'activity', label: 'Activity', content: 'Recent changes.' },
    { value: 'billing', label: 'Billing', content: '', disabled: true },
  ];
  return (
    <div className="stack">
      <Tabs aria-label="Project sections" items={items} value={tab} onValueChange={setTab} />
      <span>Selected: {tab}</span>
    </div>
  );
}
