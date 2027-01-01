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
  return (
    <Table caption="Team members" columns={columns} rows={people} rowKey={(p) => p.id} defaultSort={{ key: 'name', direction: 'asc' }} />
  );
}
