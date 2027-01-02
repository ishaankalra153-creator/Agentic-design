import { useState } from 'react';
import { FilterChip, FilterChipGroup } from '../../../src';

const options = ['Wifi', 'Kitchen', 'Washer', 'Pool'];

export default function Example() {
  const [on, setOn] = useState(['Wifi']);
  const set = (name: string, next: boolean) => setOn(next ? [...on, name] : on.filter((n) => n !== name));
  return (
    <div className="app"><div className="app-body">
      <FilterChipGroup aria-label="Amenities">
        {options.map((o) => <FilterChip key={o} label={o} selected={on.includes(o)} onSelectedChange={(next) => set(o, next)} />)}
      </FilterChipGroup>
      <FilterChipGroup aria-label="Applied filters">
        {on.map((o) => <FilterChip key={o} field="Amenity" label={o} size="sm" onRemove={() => set(o, false)} />)}
      </FilterChipGroup>
    </div></div>
  );
}
