import { useState } from 'react';
import { Button, Steps } from '../../../src';

const items = [{ title: 'Flights' }, { title: 'Travellers' }, { title: 'Seats', optional: true }, { title: 'Payment' }];
const summary = [
  ['Outbound', '14 Mar · DEL → LIS'], ['Traveller', 'Priya Raman'], ['Seat', '14C, aisle'], ['Total', '$742.00'],
];

export default function Example() {
  const [current, setCurrent] = useState(1);
  const done = current === items.length;
  return (
    <div className="app" data-width="lg">
      <div className="app-body"><Steps items={items} current={current} orientation="horizontal" onStepSelect={setCurrent} /></div>
      <dl className="summary">
        {summary.slice(0, Math.min(current + 1, 4)).map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="app-foot">
        <Button variant="ghost" size="sm" disabled={current === 0} onClick={() => setCurrent(current - 1)}>Back</Button>
        <Button size="sm" onClick={() => setCurrent(done ? 0 : current + 1)}>{done ? 'Book another' : current === 3 ? 'Pay $742.00' : 'Continue'}</Button>
      </div>
    </div>
  );
}
