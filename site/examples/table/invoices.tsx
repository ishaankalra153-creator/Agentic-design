import { Badge, Button, Table, type TableColumn } from '../../../src';
import { DownloadIcon } from '../../../src/utils/icons';

type Invoice = { id: string; date: string; status: 'Paid' | 'Due' | 'Failed'; amount: number };

const rows: Invoice[] = [
  { id: 'INV-2031', date: '1 Mar 2027', status: 'Due', amount: 1240 },
  { id: 'INV-1987', date: '1 Feb 2027', status: 'Paid', amount: 1180 },
  { id: 'INV-1942', date: '1 Jan 2027', status: 'Failed', amount: 1180 },
  { id: 'INV-1899', date: '1 Dec 2026', status: 'Paid', amount: 960 },
];
const tone = { Paid: 'success', Due: 'warning', Failed: 'destructive' } as const;
const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

const columns: TableColumn<Invoice>[] = [
  { key: 'id', header: 'Invoice', render: (r) => <span className="id">{r.id}</span>, footer: 'Total' },
  { key: 'date', header: 'Issued' },
  { key: 'status', header: 'Status', render: (r) => <Badge variant={tone[r.status]}>{r.status}</Badge> },
  { key: 'amount', header: 'Amount', align: 'end', sortValue: (r) => r.amount, render: (r) => money(r.amount), footer: money(rows.reduce((sum, r) => sum + r.amount, 0)) },
  { key: 'get', header: 'Download', hideHeader: true, align: 'end', width: '1%', render: (r) => <Button variant="ghost" size="sm" iconOnly iconStart={<DownloadIcon />} aria-label={`Download ${r.id}`} /> },
];

export default function Example() {
  return (
    <div className="app" data-width="lg" data-bare>
      <Table caption="Invoices" columns={columns} rows={rows} rowKey={(r) => r.id} toolbar={<><strong>Billing history</strong><Button variant="secondary" size="sm">Export CSV</Button></>} />
    </div>
  );
}
