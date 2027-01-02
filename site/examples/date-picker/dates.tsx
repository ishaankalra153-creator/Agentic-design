import { useState } from 'react';
import { DatePicker } from '../../../src';

export default function Example() {
  const [depart, setDepart] = useState<Date>(new Date(2027, 2, 14));
  return (
    <div className="phone">
      <DatePicker label="Depart" value={depart} min={new Date(2027, 2, 1)} onValueChange={setDepart} />
      <DatePicker label="Return" min={depart} />
      <DatePicker label="Passport expiry (locked)" defaultValue={new Date(2031, 0, 9)} disabled />
    </div>
  );
}
