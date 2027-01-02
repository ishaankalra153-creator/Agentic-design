/**
 * Filtering, sorting and saved views.
 * Desktop: view tabs, a filter popover, sortable column headers, pages.
 * Phone: cards, with Filter and Sort as sheets and a live result count.
 */
import { useState, type FormEvent } from 'react';
import { Badge, BottomSheet, Button, Card, Checkbox, Dialog, EmptyState, FilterIcon, Input, Menu, Pagination, Popover, RadioGroup, SearchBar, SortIcon, Table, useCompact, useToast, type TableSort, FilterChip, FilterChipGroup } from '../../../src';
import './data-views.css';

type Request = { id: string; title: string; customer: string; plan: string; status: string; votes: number; age: number };
type Filters = { status: string[]; plan: string[] };

const titles = ['Export trips to calendar', 'Split payment between guests', 'Offline maps', 'Invoice with company details', 'Filter by step-free access', 'Share a wishlist', 'Change dates without cancelling', 'Passkey sign in'];
const customers = ['Northwind', 'Lumen', 'Pico Studio', 'Alder & Co', 'Meridian'];
const rows: Request[] = Array.from({ length: 34 }, (_, i) => ({
  id: `REQ-${204 - i}`,
  title: titles[i % titles.length]!,
  customer: customers[(i * 3) % customers.length]!,
  plan: ['Free', 'Team', 'Enterprise'][(i * 5) % 3]!,
  status: ['Open', 'Planned', 'Shipped'][(i + Math.floor(i / 3)) % 3]!,
  votes: ((i * 37) % 90) + 3,
  age: (i % 12) + 1,
}));
const statuses = ['Open', 'Planned', 'Shipped'];
const plans = ['Free', 'Team', 'Enterprise'];
const none: Filters = { status: [], plan: [] };
const apply = (f: Filters, q: string) => rows.filter((r) => (!f.status.length || f.status.includes(r.status)) && (!f.plan.length || f.plan.includes(r.plan)) && `${r.title} ${r.customer} ${r.id}`.toLowerCase().includes(q.trim().toLowerCase()));
const sorts = [
  { value: 'votes:desc', label: 'Most votes' }, { value: 'votes:asc', label: 'Fewest votes' },
  { value: 'age:asc', label: 'Newest' }, { value: 'age:desc', label: 'Oldest' }, { value: 'customer:asc', label: 'Customer A to Z' },
];
const same = (a: Filters, b: Filters) => JSON.stringify([[...a.status].sort(), [...a.plan].sort()]) === JSON.stringify([[...b.status].sort(), [...b.plan].sort()]);
const PAGE = 8;

export default function DataViews() {
  const compact = useCompact();
  const { toast } = useToast();
  const [views, setViews] = useState([{ name: 'All requests', filters: none }, { name: 'Open enterprise', filters: { status: ['Open'], plan: ['Enterprise'] } }]);
  const [filters, setFilters] = useState<Filters>(none);
  const [draft, setDraft] = useState<Filters>(none);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<TableSort>({ key: 'votes', direction: 'desc' });
  const [page, setPage] = useState(1);
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState('');
  const [sheet, setSheet] = useState<'filter' | 'sort' | null>(null);

  const found = apply(filters, query);
  const sorted = [...found].sort((a, b) => {
    const key = sort.key as 'votes' | 'age' | 'customer';
    const result = typeof a[key] === 'number' ? (a[key] as number) - (b[key] as number) : String(a[key]).localeCompare(String(b[key]));
    return sort.direction === 'asc' ? result : -result;
  });
  const pages = Math.max(1, Math.ceil(sorted.length / PAGE));
  const shown = sorted.slice((Math.min(page, pages) - 1) * PAGE, Math.min(page, pages) * PAGE);
  const active = [...filters.status, ...filters.plan];
  const view = views.find((v) => same(v.filters, filters));

  const change = (next: Filters) => { setFilters(next); setPage(1); };
  const toggle = (f: Filters, key: keyof Filters, value: string): Filters => ({ ...f, [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value] });
  const saveView = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setViews([...views, { name: name.trim(), filters }]);
    setNaming(false);
    toast({ title: 'View saved', variant: 'success' });
  };
  const applySort = (v: string) => { const [key, direction] = v.split(':') as [string, 'asc' | 'desc']; setSort({ key, direction }); setPage(1); };
  const checks = (value: Filters, set: (f: Filters) => void) => (
    <div className="dv-checks">
      {([['status', 'Status', statuses], ['plan', 'Plan', plans]] as const).map(([key, label, options]) => (
        <fieldset key={key}>
          <legend>{label}</legend>
          {options.map((o) => (
            <div key={o} className="dv-option">
              <Checkbox label={o} checked={value[key].includes(o)} onCheckedChange={() => set(toggle(value, key, o))} />
              <span className="dv-muted" aria-hidden="true">{apply({ ...value, [key]: [o] }, query).length}</span>
            </div>
          ))}
        </fieldset>
      ))}
    </div>
  );
  const badge = (s: string) => <Badge size="sm" dot variant={s === 'Shipped' ? 'success' : s === 'Planned' ? 'primary' : 'neutral'}>{s}</Badge>;
  const nothing = <EmptyState title="No requests match" description="Remove a filter or change the search." actions={<Button variant="secondary" onClick={() => { change(none); setQuery(''); }}>Clear search and filters</Button>} />;

  return (
    <div className="dv">
      <header className="dv-head"><h1>Requests</h1><p className="dv-muted" aria-live="polite">{found.length} of {rows.length}</p></header>
      <main className="dv-page" tabIndex={0}>
        <nav className="dv-views" aria-label="Saved views">
          {views.map((v) => (
            <button key={v.name} type="button" className="dv-view ds-focusable" aria-pressed={view?.name === v.name} onClick={() => change(v.filters)}>
              {v.name}<span>{apply(v.filters, '').length}</span>
            </button>
          ))}
          {!view && <>
            <span className="dv-view" data-current="">Unsaved view<span>{apply(filters, '').length}</span></span>
            <Button variant="ghost" size="sm" onClick={() => { setName(''); setNaming(true); }}>Save view</Button>
          </>}
        </nav>
        <div className="dv-tools">
          <SearchBar label="Search requests" placeholder="Search requests" value={query} onValueChange={(v) => { setQuery(v); setPage(1); }} />
          {compact ? <>
            <Button variant="secondary" iconStart={<FilterIcon />} onClick={() => { setDraft(filters); setSheet('filter'); }}>Filter{active.length > 0 && ` (${active.length})`}</Button>
            <Button variant="secondary" iconStart={<SortIcon />} onClick={() => setSheet('sort')}>Sort</Button>
          </> : <>
            <Popover title="Filter requests" align="start" trigger={<Button variant="secondary" iconStart={<FilterIcon />}>Filter{active.length > 0 && <span className="dv-count">{active.length}</span>}</Button>}>
              {checks(filters, change)}
              <div className="dv-filter-foot">
                <span className="dv-muted">{found.length} {found.length === 1 ? 'request' : 'requests'}</span>
                <Button variant="ghost" size="sm" disabled={!active.length} onClick={() => change(none)}>Clear all</Button>
              </div>
            </Popover>
            <Menu
              trigger={<Button variant="secondary" iconStart={<SortIcon />}>{sorts.find((o) => o.value === `${sort.key}:${sort.direction}`)?.label ?? 'Sort'}</Button>}
              groups={[sorts.map((o) => ({ label: o.label, checked: o.value === `${sort.key}:${sort.direction}`, onSelect: () => applySort(o.value) }))]}
            />
          </>}
        </div>
        {active.length > 0 && (
          <div className="dv-chips">
            <FilterChipGroup aria-label="Applied filters">
              {(['status', 'plan'] as const).flatMap((key) => filters[key].map((v) => <FilterChip key={v} size="sm" field={key === 'status' ? 'Status' : 'Plan'} label={v} onRemove={() => change(toggle(filters, key, v))} />))}
            </FilterChipGroup>
            <Button variant="ghost" size="sm" onClick={() => change(none)}>Clear all</Button>
          </div>
        )}
        {compact ? (
          shown.length ? (
            <ul className="dv-cards">
              {shown.map((r) => (
                <li key={r.id}><Card className="dv-card"><div><span className="dv-muted">{r.id}</span>{badge(r.status)}</div><span className="dv-title">{r.title}</span><div><span className="dv-muted">{r.customer} · {r.plan}</span><span>{r.votes} votes</span></div></Card></li>
              ))}
            </ul>
          ) : nothing
        ) : (
          <Table
            caption="Feature requests"
            rows={shown}
            rowKey={(r) => r.id}
            sort={sort}
            onSortChange={(s) => { setSort(s); setPage(1); }}
            empty={nothing}
            columns={[
              { key: 'id', header: 'ID', render: (r) => <span className="dv-id">{r.id}</span> },
              { key: 'title', header: 'Request', render: (r) => <span className="dv-title">{r.title}</span> },
              { key: 'customer', header: 'Customer', sortValue: (r) => r.customer },
              { key: 'plan', header: 'Plan' },
              { key: 'status', header: 'Status', render: (r) => badge(r.status) },
              { key: 'age', header: 'Age', align: 'end', sortValue: (r) => r.age, render: (r) => `${r.age}w` },
              { key: 'votes', header: 'Votes', align: 'end', sortValue: (r) => r.votes },
            ]}
          />
        )}
        {pages > 1 && <Pagination page={Math.min(page, pages)} pageCount={pages} onPageChange={setPage} />}
      </main>

      <BottomSheet title="Filter" open={sheet === 'filter'} onOpenChange={(o) => !o && setSheet(null)}>
        <div className="dv-sheet">
          {checks(draft, setDraft)}
          <Button fullWidth size="lg" disabled={!apply(draft, query).length} onClick={() => { change(draft); setSheet(null); }}>Show {apply(draft, query).length} requests</Button>
        </div>
      </BottomSheet>
      <BottomSheet title="Sort by" open={sheet === 'sort'} onOpenChange={(o) => !o && setSheet(null)}>
        <RadioGroup label="Order" value={`${sort.key}:${sort.direction}`} options={sorts} onValueChange={(v) => { applySort(v); setSheet(null); }} />
      </BottomSheet>
      <Dialog size="sm" open={naming} onOpenChange={setNaming} title="Save this view" description={active.join(', ')}>
        <form className="dv-sheet" onSubmit={saveView}>
          <Input label="View name" autoFocus value={name} onValueChange={setName} />
          <Button type="submit" disabled={!name.trim() || views.some((v) => v.name === name.trim())}>Save view</Button>
        </form>
      </Dialog>
    </div>
  );
}
