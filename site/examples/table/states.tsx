import { EmptyState, Table, type TableColumn } from '../../../src';

type Person = { id: string; name: string; role: string; tasks: number };

const columns: TableColumn<Person>[] = [
  { key: 'name', header: 'Name', sortValue: (p) => p.name },
  { key: 'role', header: 'Team' },
  { key: 'tasks', header: 'Open tasks', align: 'end', sortValue: (p) => p.tasks },
];

export default function Example() {
  return (
    <div className="stack wide">
      <Table caption="Loading members" loading columns={columns} rows={[]} rowKey={(p) => p.id} />
      <Table caption="No members" columns={columns} rows={[]} rowKey={(p) => p.id} empty={<EmptyState size="sm" title="No members yet" />} />
    </div>
  );
}
