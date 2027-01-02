import { useState } from 'react';
import { Avatar, Badge, Button, Input, Menu, SegmentedControl, Table, type TableColumn } from '../../../src';
import { MoreIcon, PlusIcon } from '../../../src/utils/icons';

type Member = { name: string; email: string; role: 'Owner' | 'Admin' | 'Member'; state: 'Active' | 'Invited'; seen: string };

const people: Member[] = [
  { name: 'Priya Raman', email: 'priya@northwind.co', role: 'Owner', state: 'Active', seen: '2 min ago' },
  { name: 'Marcus Chen', email: 'marcus@northwind.co', role: 'Admin', state: 'Active', seen: '1 hour ago' },
  { name: 'Elena Voss', email: 'elena@northwind.co', role: 'Member', state: 'Active', seen: 'Yesterday' },
  { name: 'Aisha Bello', email: 'aisha@northwind.co', role: 'Member', state: 'Invited', seen: '—' },
  { name: 'Wen Li', email: 'wen@northwind.co', role: 'Admin', state: 'Active', seen: '3 days ago' },
  { name: 'Tomás Ortega', email: 'tomas@northwind.co', role: 'Member', state: 'Active', seen: 'Last week' },
  { name: 'Noor Haddad', email: 'noor@northwind.co', role: 'Member', state: 'Invited', seen: '—' },
];

const columns: TableColumn<Member>[] = [
  { key: 'name', header: 'Member', sortValue: (m) => m.name, render: (m) => <span className="person"><Avatar size="sm" tinted name={m.name} /><span><strong>{m.name}</strong><small>{m.email}</small></span></span> },
  { key: 'role', header: 'Role', sortValue: (m) => m.role, render: (m) => <Badge variant={m.role === 'Owner' ? 'violet' : 'neutral'}>{m.role}</Badge> },
  { key: 'state', header: 'Status', render: (m) => <Badge appearance="surface" variant={m.state === 'Active' ? 'success' : 'warning'}>{m.state}</Badge> },
  { key: 'seen', header: 'Last active' },
  { key: 'actions', header: 'Actions', hideHeader: true, align: 'end', width: '1%', render: (m) => (
    <Menu align="end" trigger={<Button variant="ghost" size="sm" iconOnly iconStart={<MoreIcon />} aria-label={`Actions for ${m.name}`} />} groups={[[{ label: 'Change role' }, { label: 'Resend invite', disabled: m.state === 'Active' }], [{ label: 'Remove from workspace', variant: 'destructive', disabled: m.role === 'Owner' }]]} />
  ) },
];

export default function Example() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState('All');
  const rows = people.filter((m) => (state === 'All' || m.state === state) && `${m.name} ${m.email}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="app" data-width="lg" data-bare>
      <Table
        caption="Workspace members"
        columns={columns}
        rows={rows}
        rowKey={(m) => m.email}
        pageSize={4}
        selectable
        empty={`No members match “${query}”.`}
        toolbar={<>
          <SegmentedControl size="sm" aria-label="Status" value={state} onValueChange={setState} options={[{ value: 'All', label: 'All', count: people.length }, { value: 'Active', label: 'Active' }, { value: 'Invited', label: 'Invited', count: 2 }]} />
          <span className="cluster"><Input label={<span className="sr">Search members</span>} placeholder="Search members" type="search" value={query} onValueChange={setQuery} /><Button size="sm" iconStart={<PlusIcon />}>Invite</Button></span>
        </>}
      />
    </div>
  );
}
