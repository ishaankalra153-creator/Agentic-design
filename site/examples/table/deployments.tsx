import { useState } from 'react';
import { Badge, Table, type TableColumn } from '../../../src';

type Deploy = { sha: string; message: string; branch: string; status: 'Ready' | 'Building' | 'Failed'; took: string };

const rows: Deploy[] = [
  { sha: '4c4b40', message: 'Show fare breakdown on summary', branch: 'main', status: 'Building', took: '0:42' },
  { sha: '9a1fe2', message: 'Fix offline receipts', branch: 'fix/receipts', status: 'Ready', took: '1:58' },
  { sha: 'e07c13', message: 'Rename Rides to Trips', branch: 'main', status: 'Ready', took: '2:04' },
  { sha: '51bd8a', message: 'Upgrade map tiles', branch: 'chore/maps', status: 'Failed', took: '0:31' },
];

const columns: TableColumn<Deploy>[] = [
  { key: 'message', header: 'Commit', render: (r) => <span className="person"><span><strong>{r.message}</strong><small className="id">{r.sha}</small></span></span> },
  { key: 'branch', header: 'Branch', render: (r) => <Badge appearance="outline">{r.branch}</Badge> },
  { key: 'status', header: 'Status', render: (r) => <Badge variant={r.status === 'Ready' ? 'success' : r.status === 'Failed' ? 'destructive' : 'info'} loading={r.status === 'Building'}>{r.status}</Badge> },
  { key: 'took', header: 'Duration', align: 'end' },
];

export default function Example() {
  const [open, setOpen] = useState<Deploy | null>(null);
  return (
    <div className="app" data-width="lg" data-bare>
      <Table caption="Deployments" indexColumn columns={columns} rows={rows} rowKey={(r) => r.sha} onRowClick={setOpen} />
      <p className="note" role="status">{open ? `Opening build log for ${open.sha}` : 'Select a row to open its build log.'}</p>
    </div>
  );
}
