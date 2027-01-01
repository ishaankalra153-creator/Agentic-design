import { useState } from 'react';
import { Avatar, Badge, Button, Table, type TableColumn } from '../../../src';

type Issue = { id: string; title: string; status: string; tone: 'primary' | 'warning' | 'success'; owner: string; points: number };

const rows: Issue[] = [
  { id: 'MOB-412', title: 'Offline receipts fail to open', status: 'In progress', tone: 'primary', owner: 'Marcus Chen', points: 5 },
  { id: 'MOB-398', title: 'Fare breakdown on summary', status: 'In review', tone: 'warning', owner: 'Elena Voss', points: 3 },
  { id: 'MOB-377', title: 'Rename Rides to Trips', status: 'Done', tone: 'success', owner: 'Aisha Bello', points: 1 },
];

const columns: TableColumn<Issue>[] = [
  { key: 'id', header: 'ID', render: (r) => <span className="id">{r.id}</span> },
  { key: 'title', header: 'Title', sortValue: (r) => r.title },
  { key: 'status', header: 'Status', render: (r) => <Badge size="sm" dot variant={r.tone}>{r.status}</Badge> },
  { key: 'owner', header: 'Owner', render: (r) => <Avatar size="xs" name={r.owner} /> },
  { key: 'points', header: 'Points', align: 'end', sortValue: (r) => r.points },
];

export default function Example() {
  const [selected, setSelected] = useState(['MOB-398']);
  return (
    <div className="app" data-width="lg">
      <div className="app-head"><span className="app-title">{selected.length ? `${selected.length} selected` : 'Sprint 14'}</span><Button size="sm" variant="secondary" disabled={!selected.length}>Move to next sprint</Button></div>
      <Table caption="Sprint 14 issues" selectable density="compact" selected={selected} onSelectedChange={setSelected} columns={columns} rows={rows} rowKey={(r) => r.id} />
    </div>
  );
}
