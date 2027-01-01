import { Combobox } from '../../../src';

const cities = [
  { value: 'del', label: 'Delhi' },
  { value: 'mum', label: 'Mumbai' },
  { value: 'blr', label: 'Bengaluru' },
  { value: 'pun', label: 'Pune' },
  { value: 'jai', label: 'Jaipur' },
  { value: 'ooo', label: 'Ooty', disabled: true },
];

export default function Example() {
  return (
    <div className="stack">
      <Combobox label="City" options={cities} placeholder="Search cities" description="Type to filter." />
    </div>
  );
}
