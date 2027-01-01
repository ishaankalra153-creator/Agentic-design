import { useState } from 'react';
import { Avatar, Badge, Button, EmptyState, Input, Menu, Pagination, Table, ToggleGroup, useToast, type TableColumn } from '../../../src';

type Member = { id: string; name: string; team: string; status: 'Active' | 'Invited'; tasks: number };

const members: Member[] = [
  ['Priya Raman', 'Design', 'Active', 12], ['Marcus Chen', 'Engineering', 'Active', 7], ['Elena Voss', 'Product', 'Invited', 0],
  ['Tomás Ortega', 'Engineering', 'Active', 15], ['Aisha Bello', 'Design', 'Invited', 0], ['Wen Li', 'Product', 'Active', 9],
  ['Sofia Marin', 'Engineering', 'Active', 4],
].map(([name, team, status, tasks], i) => ({ id: String(i), name, team, status, tasks }) as Member);

const PER_PAGE = 4;

/** Render inside `ToastProvider`, mounted once at the app root. */
export default function Records() {
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);

  const found = members.filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase()) && (status.length === 0 || status.includes(m.status)));
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const rows = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const clear = () => { setQuery(''); setStatus([]); setPage(1); };

  const columns: TableColumn<Member>[] = [
    { key: 'name', header: 'Name', sortValue: (m) => m.name, render: (m) => <span className="person"><Avatar name={m.name} size="sm" />{m.name}</span> },
    { key: 'team', header: 'Team', sortValue: (m) => m.team },
    { key: 'status', header: 'Status', render: (m) => <Badge variant={m.status === 'Active' ? 'success' : 'neutral'} dot>{m.status}</Badge> },
    { key: 'tasks', header: 'Tasks', align: 'end', sortValue: (m) => m.tasks },
    {
      key: 'actions', header: 'Actions', hideHeader: true, align: 'end',
      render: (m) => (
        <Menu
          align="end"
          trigger={<Button variant="ghost" size="sm" aria-label={`Actions for ${m.name}`}>⋯</Button>}
          groups={[[{ label: 'Copy name', onSelect: () => toast({ title: `Copied ${m.name}` }) }], [{ label: 'Remove', variant: 'destructive', onSelect: () => toast({ title: `Removed ${m.name}`, action: { label: 'Undo', onClick: () => toast({ title: 'Restored' }) } }) }]]}
        />
      ),
    },
  ];

  return (
    <div className="pattern">
      <div className="toolbar">
        <Input label="Search members" type="search" value={query} onValueChange={(v) => { setQuery(v); setPage(1); }} />
        <ToggleGroup aria-label="Filter by status" multiple value={status} onValueChange={(v) => { setStatus(v); setPage(1); }} options={[{ value: 'Active', label: 'Active' }, { value: 'Invited', label: 'Invited' }]} />
      </div>
      {selected.length > 0 && (
        <div className="bulk" role="status">
          <span>{selected.length} selected</span>
          <Button size="sm" variant="ghost" onClick={() => setSelected([])}>Clear selection</Button>
        </div>
      )}
      <Table
        caption="Members"
        columns={columns}
        rows={rows}
        rowKey={(m) => m.id}
        selectable
        selected={selected}
        onSelectedChange={setSelected}
        empty={<EmptyState size="sm" title="No members match" description="Check the spelling or clear the filters." actions={<Button size="sm" variant="secondary" onClick={clear}>Clear filters</Button>} />}
      />
      <div className="pattern-foot">
        <span>{found.length} members</span>
        {pages > 1 && <Pagination size="sm" page={page} pageCount={pages} onPageChange={setPage} />}
      </div>
    </div>
  );
}
