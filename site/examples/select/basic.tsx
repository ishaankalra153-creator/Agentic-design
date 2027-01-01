import { Select } from '../../../src';

export default function Example() {
  const regions = [
    { value: 'in', label: 'India' },
    { value: 'eu', label: 'Europe' },
    { value: 'us', label: 'United States' },
    { value: 'ap', label: 'Asia Pacific', disabled: true },
  ];
  return (
    <div className="stack">
      <Select label="Region" options={regions} description="Where your data is stored." />
    </div>
  );
}
