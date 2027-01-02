import { Progress, Table, type TableColumn } from '../../../src';

type Line = { id: string; name: string; requests: number; share: number; children?: Line[] };

const rows: Line[] = [
  { id: 'web', name: 'Web app', requests: 184200, share: 62, children: [
    { id: 'web-search', name: 'Search', requests: 112400, share: 38 },
    { id: 'web-checkout', name: 'Checkout', requests: 71800, share: 24 },
  ] },
  { id: 'mobile', name: 'Mobile apps', requests: 86300, share: 29, children: [
    { id: 'ios', name: 'iOS', requests: 51200, share: 17 },
    { id: 'android', name: 'Android', requests: 35100, share: 12 },
  ] },
  { id: 'partners', name: 'Partner API', requests: 26700, share: 9 },
];

const columns: TableColumn<Line>[] = [
  { key: 'name', header: 'Source' },
  { key: 'requests', header: 'Requests', align: 'end', render: (r) => r.requests.toLocaleString('en-US') },
  { key: 'share', header: 'Share of quota', width: '40%', render: (r) => <div className="meter"><Progress size="sm" showValue={false} label={<span className="sr">{r.name} share</span>} value={r.share} tone={r.share > 50 ? 'warning' : 'default'} /><span>{r.share}%</span></div> },
];

export default function Example() {
  return (
    <div className="app" data-width="lg" data-bare>
      <Table caption="API usage by source" columns={columns} rows={rows} rowKey={(r) => r.id} getSubRows={(r) => r.children} defaultExpanded={['web']} />
    </div>
  );
}
