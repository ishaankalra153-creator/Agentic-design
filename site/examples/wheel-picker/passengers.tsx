import { useState } from 'react';
import { Button, WheelPicker } from '../../../src';

const options = Array.from({ length: 9 }, (_, i) => ({ value: String(i + 1), label: i === 0 ? '1 traveller' : `${i + 1} travellers` }));

export default function Example() {
  const [value, setValue] = useState('2');
  return (
    <div className="phone">
      <WheelPicker label="Travellers" options={options} value={value} onValueChange={setValue} />
      <Button fullWidth>Search for {value}</Button>
    </div>
  );
}
