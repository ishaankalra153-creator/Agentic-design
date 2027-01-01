import { Select } from '../../src';

const regions = [
  { value: 'in', label: 'India' },
  { value: 'eu', label: 'Europe' },
  { value: 'us', label: 'United States' },
  { value: 'ap', label: 'Asia Pacific', disabled: true },
];

export default function Demo() {
  return (
    <div className="stack">
      <Select label="Region" options={regions} description="Where your data is stored." />
      <Select label="Billing region" options={regions} error="Choose a billing region." />
    </div>
  );
}
