import { Combobox } from '../../../src';

const airports = [
  { value: 'LIS', label: 'Lisbon (LIS)', description: 'Humberto Delgado, Portugal' },
  { value: 'LHR', label: 'London Heathrow (LHR)', description: 'United Kingdom' },
  { value: 'LGW', label: 'London Gatwick (LGW)', description: 'United Kingdom' },
  { value: 'BLR', label: 'Bengaluru (BLR)', description: 'Kempegowda, India' },
  { value: 'BER', label: 'Berlin (BER)', description: 'Brandenburg, Germany' },
];

export default function Example() {
  return (
    <div className="narrow col">
      <Combobox label="From" defaultValue="BLR" options={airports} />
      <Combobox label="To" placeholder="City or airport code" options={airports} emptyText="No airport matches. Try the city name." />
    </div>
  );
}
