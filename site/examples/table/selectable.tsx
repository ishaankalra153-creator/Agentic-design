import { useState } from 'react';
import { Table, type TableColumn } from '../../../src';

type Person = { id: string; name: string; role: string; tasks: number };

const people: Person[] = [
  { id: '1', name: 'Asha Rao', role: 'Design', tasks: 12 },
  { id: '2', name: 'Dev Mehta', role: 'Engineering', tasks: 7 },
  { id: '3', name: 'Mia Chen', role: 'Product', tasks: 21 },
];

const columns: TableColumn<Person>[] = [
  { key: 'name', header: 'Name', sortValue: (p) => p.name },
  { key: 'role', header: 'Team' },
  { key: 'tasks', header: 'Open tasks', align: 'end', sortValue: (p) => p.tasks },
];

export default function Example() {
  const [selected, setSelected] = useState<string[]>(['2']);
  return (
    <div className="stack wide">
      <Table caption="Select members" selectable density="compact" selected={selected} onSelectedChange={setSelected} columns={columns} rows={people} rowKey={(p) => p.id} />
      <span>{selected.length} selected</span>
    </div>
  );
}
