import { useState } from 'react';
import { Badge, ToggleGroup } from '../../../src';

const hotels = [
  { name: 'Hotel Avenida', tags: ['wifi', 'breakfast'], price: '$142' },
  { name: 'Alfama Rooms', tags: ['wifi', 'refund'], price: '$96' },
  { name: 'Riverside Suites', tags: ['wifi', 'breakfast', 'refund'], price: '$188' },
];

export default function Example() {
  const [on, setOn] = useState(['breakfast']);
  const shown = hotels.filter((h) => on.every((tag) => h.tags.includes(tag)));
  return (
    <div className="app">
      <div className="app-head">
        <ToggleGroup size="sm" multiple aria-label="Filters" value={on} onValueChange={setOn} options={[{ value: 'wifi', label: 'Wi-Fi' }, { value: 'breakfast', label: 'Breakfast' }, { value: 'refund', label: 'Refundable' }]} />
        <Badge>{shown.length} stays</Badge>
      </div>
      <ul className="items">{shown.map((h) => <li className="item" key={h.name}><span className="item-main"><span className="item-title">{h.name}</span></span><span className="num">{h.price}</span></li>)}</ul>
    </div>
  );
}
