import { useState } from 'react';
import { Button, EmptyState, SegmentedControl, Table } from '../../../src';

const columns = [{ key: 'trip', header: 'Trip' }, { key: 'traveller', header: 'Traveller' }, { key: 'total', header: 'Total', align: 'end' as const }];
const rows = [{ trip: 'Lisbon offsite', traveller: 'Priya Raman', total: '$1,214' }, { trip: 'Berlin visit', traveller: 'Wen Li', total: '$486' }];

export default function Example() {
  const [state, setState] = useState('loading');
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Expenses</span><SegmentedControl size="sm" aria-label="State" value={state} onValueChange={setState} options={[{ value: 'data', label: 'Data' }, { value: 'loading', label: 'Loading' }, { value: 'empty', label: 'Empty' }]} /></div>
      <Table caption="Expenses" columns={columns} rows={state === 'data' ? rows : []} rowKey={(r) => r.trip} loading={state === 'loading'} empty={<EmptyState size="sm" title="No expenses in March" actions={<Button size="sm">Add expense</Button>} />} />
    </div>
  );
}
