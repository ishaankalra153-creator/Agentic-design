import { useState } from 'react';
import { Button, NumberField } from '../../../src';

export default function Example() {
  const [people, setPeople] = useState<number | null>(6);
  const rooms = Math.ceil((people ?? 0) / 2);
  return (
    <div className="app" data-width="sm">
      <div className="app-body">
        <NumberField label="Travellers" min={1} max={20} value={people} onValueChange={setPeople} description="Groups over 20 need a quote." />
        <NumberField label="Rooms" min={1} defaultValue={3} />
        <Button fullWidth>Search stays ({rooms}+ rooms)</Button>
      </div>
    </div>
  );
}
