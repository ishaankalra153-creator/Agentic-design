import { useState } from 'react';
import { Select } from '../../../src';

export default function Example() {
  const [region, setRegion] = useState<string | null>('in');
  const regions = [
    { value: 'in', label: 'India' },
    { value: 'eu', label: 'Europe' },
    { value: 'us', label: 'United States' },
    { value: 'ap', label: 'Asia Pacific', disabled: true },
  ];
  return (
    <div className="stack">
      <Select label="Region" options={regions} value={region} onValueChange={setRegion} />
      <span>Value: {region ?? 'none'}</span>
    </div>
  );
}
