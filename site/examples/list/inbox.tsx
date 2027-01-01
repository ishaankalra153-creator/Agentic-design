import { useState } from 'react';
import { Badge, ListGroup, ListRow } from '../../../src';

const start = [
  { id: 'a', title: 'Approve Lisbon booking', who: 'Marcus Chen · $742', state: 'Due today' },
  { id: 'b', title: 'Receipt missing', who: 'Taxi, 11 Mar · $34', state: 'New' },
  { id: 'c', title: 'Gate changed to B12', who: 'TP 1904', state: 'Info' },
];

export default function Example() {
  const [rows, setRows] = useState(start);
  const remove = (id: string) => setRows((all) => all.filter((r) => r.id !== id));
  return (
    <div className="phone">
      <ListGroup header="Needs you" footer={rows.length ? undefined : 'All caught up.'}>
        {rows.map((r) => (
          <ListRow key={r.id} title={r.title} subtitle={r.who} trailing={<Badge size="sm">{r.state}</Badge>}
            actions={[{ label: 'Done', onSelect: () => remove(r.id) }, { label: 'Delete', destructive: true, onSelect: () => remove(r.id) }]} />
        ))}
      </ListGroup>
    </div>
  );
}
