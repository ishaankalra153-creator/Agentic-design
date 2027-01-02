import { useState } from 'react';
import { Chart, SegmentedControl } from '../../../src';

const series = [{ key: 'visits', label: 'Visits' }, { key: 'signups', label: 'Sign-ups' }];
const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
const data = months.map((label, i) => ({ label, values: { visits: [8200, 9100, 8800, 10400, 12100, 13800][i]!, signups: [900, 1400, 1300, 2100, 2600, 3400][i]! } }));

export default function Example() {
  const [range, setRange] = useState('6');
  return (
    <div className="col">
      <SegmentedControl aria-label="Period" value={range} onValueChange={setRange} options={[{ value: '3', label: '3 months' }, { value: '6', label: '6 months' }]} />
      <Chart title="Growth" type="lines" series={series} data={data.slice(-Number(range))} />
    </div>
  );
}
