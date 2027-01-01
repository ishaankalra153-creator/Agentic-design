import { useState } from 'react';
import { Button, RadioGroup } from '../../../src';

const fares = [
  { value: 'saver', label: 'Saver', description: 'Cabin bag only. No changes.', meta: '$612' },
  { value: 'flex', label: 'Flex', description: 'Checked bag, one free change.', meta: '$742' },
  { value: 'business', label: 'Business', description: 'Needs manager approval.', meta: '$1,980' },
];

export default function Example() {
  const [fare, setFare] = useState('flex');
  return (
    <div className="narrow col">
      <RadioGroup variant="card" label="Fare" options={fares} value={fare} onValueChange={setFare} />
      <Button fullWidth>Continue with {fares.find((f) => f.value === fare)!.label}</Button>
    </div>
  );
}
