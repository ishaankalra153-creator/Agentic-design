import { useEffect, useState } from 'react';
import { Avatar, Badge, Button, Checkbox, Drawer, EmptyState, FilterChip, FilterChipGroup, Input, Menu, SegmentedControl, Select, Textarea, useToast, CloseIcon, ChevronIcon, PlusIcon, RowsIcon, FilterIcon, InboxIcon, UserIcon, FileIcon, ClockIcon, GridIcon } from '../../../src';
import './issue-tracker.css';

export type Status = 'in_progress' | 'todo' | 'backlog' | 'done';
export type Priority = 'urgent' | 'high' | 'medium' | 'low' | 'none';
export type Issue = {
  id: string; title: string; status: Status; priority: Priority;
  assignee: string | null; labels: string[]; due?: string; description?: string;
  comments: { author: string; body: string; when: string }[];
};

const statuses: Record<Status, string> = { in_progress: 'In progress', todo: 'Todo', backlog: 'Backlog', done: 'Done' };
const priorities: Record<Priority, string> = { urgent: 'Urgent', high: 'High', medium: 'Medium', low: 'Low', none: 'No priority' };
const people = ['Priya Raman', 'Marcus Chen', 'Elena Voss', 'Tomás Ortega', 'Aisha Bello'];
const me = 'Priya Raman';

const sample: Issue[] = [
  { id: 'MOB-412', title: 'Card payment fails when the billing address has an emoji', status: 'in_progress', priority: 'urgent', assignee: 'Marcus Chen', labels: ['Bug'], due: 'Jan 5', description: 'Checkout returns a generic error. Reproduced on iOS 18 and Android 15 with a saved address that includes an emoji.', comments: [{ author: 'Elena Voss', body: 'Support has 14 tickets for this since Monday.', when: '2h ago' }] },
  { id: 'MOB-398', title: 'Show the total price with fees on search results', status: 'in_progress', priority: 'high', assignee: 'Priya Raman', labels: ['Feature'], due: 'Jan 9', comments: [] },
  { id: 'MOB-421', title: 'Offline boarding pass does not refresh after a gate change', status: 'todo', priority: 'high', assignee: 'Tomás Ortega', labels: ['Bug'], comments: [] },
  { id: 'MOB-415', title: 'Add passport expiry reminder to trip checklist', status: 'todo', priority: 'medium', assignee: null, labels: ['Feature'], comments: [] },
  { id: 'MOB-407', title: 'Date picker allows a return date before departure', status: 'todo', priority: 'medium', assignee: 'Aisha Bello', labels: ['Bug', 'Design'], comments: [] },
  { id: 'MOB-389', title: 'Audit empty states across saved trips', status: 'backlog', priority: 'low', assignee: 'Aisha Bello', labels: ['Design'], comments: [] },
  { id: 'MOB-376', title: 'Move analytics events to the new schema', status: 'backlog', priority: 'none', assignee: null, labels: ['Chore'], comments: [] },
  { id: 'MOB-402', title: 'Keep the guest count when editing search dates', status: 'done', priority: 'medium', assignee: 'Priya Raman', labels: ['Bug'], comments: [] },
];

/* Status and priority need a shape as well as a colour. */
function StatusIcon({ status }: { status: Status }) {
  return (
    <svg className="it-status" data-status={status} viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="7" cy="7" r="5.5" fill="none" strokeWidth="1.5" strokeDasharray={status === 'backlog' ? '2 2' : undefined} />
      {status === 'in_progress' && <path d="M7 3.5a3.5 3.5 0 010 7z" />}
      {status === 'done' && <><circle cx="7" cy="7" r="5.5" /><path className="it-tick" d="M4.5 7.2l1.8 1.7 3.2-3.4" fill="none" strokeWidth="1.5" /></>}
    </svg>
  );
}
function PriorityIcon({ priority }: { priority: Priority }) {
  const level = { urgent: 3, high: 3, medium: 2, low: 1, none: 0 }[priority];
  return (
    <svg className="it-priority" data-priority={priority} viewBox="0 0 14 14" aria-hidden="true">
      {[0, 1, 2].map((i) => <rect key={i} x={1.5 + i * 4} y={8 - i * 3} width="3" height={4 + i * 3} rx="1" opacity={i < level ? 1 : 0.25} />)}
    </svg>
  );
}

export default function IssueTracker({ initialIssues = sample }: { initialIssues?: Issue[] }) {
  const { toast } = useToast();
  const [issues, setIssues] = useState(initialIssues);
  const [view, setView] = useState('all');
  const [assignees, setAssignees] = useState<string[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<Priority[]>([]);
  const [groupBy, setGroupBy] = useState<'status' | 'assignee'>('status');
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [comment, setComment] = useState('');
  const [nav, setNav] = useState(false);

  const update = (ids: string[], patch: Partial<Issue>) => setIssues((all) => all.map((i) => (ids.includes(i.id) ? { ...i, ...patch } : i)));
  const remove = (ids: string[]) => {
    const before = issues;
    setIssues(issues.filter((i) => !ids.includes(i.id)));
    setSelected([]);
    setOpenId(null);
    toast({ title: ids.length === 1 ? `${ids[0]} deleted` : `${ids.length} issues deleted`, action: { label: 'Undo', onClick: () => setIssues(before) } });
  };

  // "C" starts a new issue, unless someone is typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== 'c' || e.metaKey || e.ctrlKey || e.altKey || t.closest('input, textarea, [contenteditable], [role="dialog"], [role="menu"]')) return;
      e.preventDefault();
      setAdding(groupBy === 'status' ? 'todo' : 'Unassigned');
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [groupBy]);

  const visible = issues.filter((i) =>
    (view === 'all' || (view === 'active' ? i.status === 'todo' || i.status === 'in_progress' : i.status === 'backlog')) &&
    (!assignees.length || assignees.includes(i.assignee ?? 'Unassigned')) &&
    (!priorityFilter.length || priorityFilter.includes(i.priority)));

  const groups = (groupBy === 'status'
    ? (Object.keys(statuses) as Status[]).map((s) => ({ key: s as string, label: statuses[s], items: visible.filter((i) => i.status === s) }))
    : [...people, 'Unassigned'].map((p) => ({ key: p, label: p, items: visible.filter((i) => (i.assignee ?? 'Unassigned') === p) }))
  ).filter((g) => g.items.length || g.key === adding);

  const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  const clearFilters = () => { setAssignees([]); setPriorityFilter([]); setView('all'); };

  const add = (group: string) => {
    const title = draft.trim();
    if (!title) return setAdding(null);
    const next = Math.max(0, ...issues.map((i) => Number(i.id.split('-')[1]))) + 1;
    setIssues([...issues, {
      id: `MOB-${next}`, title, priority: 'none', labels: [], comments: [],
      status: groupBy === 'status' ? (group as Status) : 'todo',
      assignee: groupBy === 'assignee' && group !== 'Unassigned' ? group : null,
    }]);
    setDraft('');
  };

  const statusActions = (ids: string[], current?: Status) => (Object.keys(statuses) as Status[]).map((s) => ({ label: statuses[s], checked: current === s, onSelect: () => update(ids, { status: s }) }));
  const priorityActions = (ids: string[], current?: Priority) => (Object.keys(priorities) as Priority[]).map((p) => ({ label: priorities[p], checked: current === p, onSelect: () => update(ids, { priority: p }) }));
  const assigneeActions = (ids: string[], current?: string | null) => [...people, null].map((p) => ({ label: p ?? 'Unassigned', checked: current === p, onSelect: () => update(ids, { assignee: p }) }));

  const open = issues.find((i) => i.id === openId);
  const navigation = (
    <nav className="it-nav" aria-label="Workspace">
      <Menu
        trigger={<button type="button" className="it-workspace ds-focusable"><Avatar name="Wayfare Labs" shape="square" size="sm" tinted />Wayfare Labs</button>}
        groups={[[{ label: 'Workspace settings' }, { label: 'Invite members' }], [{ label: 'Switch workspace' }, { label: 'Log out' }]]}
      />
      <ul>
        <li><a className="it-link ds-focusable" href="#inbox"><InboxIcon variant="outline" />Inbox<span className="it-count">3</span></a></li>
        <li><a className="it-link ds-focusable" href="#my-issues"><UserIcon variant="outline" />My issues<span className="it-count">{issues.filter((i) => i.assignee === me && i.status !== 'done').length}</span></a></li>
      </ul>
      <p className="it-nav-title">Mobile team</p>
      <ul>
        <li><a className="it-link ds-focusable" href="#issues" aria-current="page"><FileIcon variant="outline" />Issues</a></li>
        <li><a className="it-link ds-focusable" href="#cycles"><ClockIcon variant="outline" />Cycles</a></li>
        <li><a className="it-link ds-focusable" href="#projects"><GridIcon variant="outline" />Projects</a></li>
      </ul>
    </nav>
  );

  return (
    <div className="it">
      <aside className="it-side">{navigation}</aside>
      <main className="it-main">
        <header className="it-header">
          <Drawer side="left" size="sm" title="Navigation" open={nav} onOpenChange={setNav} trigger={<Button variant="ghost" size="sm" className="it-menu" aria-label="Open navigation" iconStart={<RowsIcon />} iconOnly />}>{navigation}</Drawer>
          <h1>Mobile issues</h1>
          <SegmentedControl size="sm" aria-label="View" value={view} onValueChange={(v) => { setView(v); setSelected([]); }} options={[{ value: 'all', label: 'All' }, { value: 'active', label: 'Active' }, { value: 'backlog', label: 'Backlog' }]} />
          <div className="it-tools">
            <Menu
              align="end"
              trigger={<Button variant="secondary" size="sm" iconStart={<FilterIcon />} aria-label="Filter"><span className="it-tool-label">Filter</span></Button>}
              groups={[
                { label: 'Assignee', items: [...people, 'Unassigned'].map((p) => ({ label: p, checked: assignees.includes(p), onSelect: () => setAssignees((a) => toggle(a, p)) })) },
                { label: 'Priority', items: (Object.keys(priorities) as Priority[]).map((p) => ({ label: priorities[p], checked: priorityFilter.includes(p), onSelect: () => setPriorityFilter((a) => toggle(a, p)) })) },
              ]}
            />
            <Menu
              align="end"
              trigger={<Button variant="secondary" size="sm" iconStart={<RowsIcon />} aria-label="Display"><span className="it-tool-label">Display</span></Button>}
              groups={[{ label: 'Group by', items: [{ label: 'Status', checked: groupBy === 'status', onSelect: () => setGroupBy('status') }, { label: 'Assignee', checked: groupBy === 'assignee', onSelect: () => setGroupBy('assignee') }] }]}
            />
            <Button size="sm" className="it-new" iconStart={<PlusIcon />} aria-label="New issue" onClick={() => { setAdding('todo'); setGroupBy('status'); }}><span>New issue</span></Button>
          </div>
        </header>

        {(assignees.length > 0 || priorityFilter.length > 0) && (
          <div className="it-filters">
            <FilterChipGroup aria-label="Applied filters">
              {assignees.map((a) => <FilterChip key={a} size="sm" field="Assignee" label={a} onRemove={() => setAssignees(toggle(assignees, a))} />)}
              {priorityFilter.map((p) => <FilterChip key={p} size="sm" field="Priority" label={priorities[p]} onRemove={() => setPriorityFilter(toggle(priorityFilter, p))} />)}
            </FilterChipGroup>
            <Button variant="ghost" size="sm" onClick={clearFilters}>Clear all</Button>
          </div>
        )}

        <div className="it-list">
          {groups.length === 0 && (
            <div className="it-empty">
              <EmptyState
                title={issues.length ? 'No issues match these filters' : 'No issues yet'}
                description={issues.length ? `${issues.length} issues are hidden by the current view.` : 'Issues track bugs, features and tasks for this team.'}
                actions={issues.length
                  ? <Button variant="secondary" size="sm" onClick={clearFilters}>Clear filters</Button>
                  : <Button size="sm" onClick={() => setAdding('todo')}>Create your first issue</Button>}
              />
            </div>
          )}
          {groups.map((g) => (
            <section key={g.key} aria-label={`${g.label}, ${g.items.length} issues`}>
              <div className="it-group">
                <button type="button" className="it-group-toggle ds-focusable" aria-expanded={!collapsed.includes(g.key)} onClick={() => setCollapsed(toggle(collapsed, g.key))}>
                  <span className="it-caret" aria-hidden="true"><ChevronIcon /></span>
                  {groupBy === 'status' ? <StatusIcon status={g.key as Status} /> : <Avatar name={g.label} size="xs" tinted />}
                  <h2>{g.label}</h2><span className="it-count">{g.items.length}</span>
                </button>
                <Button variant="ghost" size="sm" iconOnly iconStart={<PlusIcon />} aria-label={`New issue in ${g.label}`} onClick={() => { setAdding(g.key); setCollapsed(collapsed.filter((c) => c !== g.key)); }} />
              </div>
              {!collapsed.includes(g.key) && (
                <ul className="it-rows">
                  {g.items.map((i) => (
                    <li key={i.id} className="it-row" data-selected={selected.includes(i.id) || undefined}>
                      <span className="it-check"><Checkbox label={<span className="it-sr">Select {i.id}</span>} checked={selected.includes(i.id)} onCheckedChange={() => setSelected(toggle(selected, i.id))} /></span>
                      <Menu trigger={<button type="button" className="it-icon ds-focusable" aria-label={`Priority: ${priorities[i.priority]}. Change`}><PriorityIcon priority={i.priority} /></button>} groups={[priorityActions([i.id], i.priority)]} />
                      <span className="it-id">{i.id}</span>
                      <Menu trigger={<button type="button" className="it-icon ds-focusable" aria-label={`Status: ${statuses[i.status]}. Change`}><StatusIcon status={i.status} /></button>} groups={[statusActions([i.id], i.status)]} />
                      <button type="button" className="it-title ds-focusable" onClick={() => { setOpenId(i.id); setComment(''); }}>{i.title}</button>
                      <span className="it-labels">{i.labels.map((l) => <Badge key={l} size="sm" appearance="outline">{l}</Badge>)}</span>
                      <span className="it-due">{i.due && <><span className="it-sr">Due </span>{i.due}</>}</span>
                      <Menu align="end" trigger={<button type="button" className="it-icon ds-focusable" aria-label={i.assignee ? `${i.assignee.split(' ').map((w) => w[0]).join('')} ${i.assignee}, assignee. Change` : 'Assignee: none. Change'}>{i.assignee ? <span aria-hidden="true"><Avatar name={i.assignee} size="xs" tinted /></span> : <span className="it-nobody" />}</button>} groups={[assigneeActions([i.id], i.assignee)]} />
                    </li>
                  ))}
                </ul>
              )}
              {adding === g.key && (
                <form className="it-add" onSubmit={(e) => { e.preventDefault(); add(g.key); }}>
                  <input autoFocus aria-label={`Title of new issue in ${g.label}`} placeholder="Issue title. Enter to save, Esc to cancel" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') { setAdding(null); setDraft(''); } }} />
                  <Button type="submit" size="sm" disabled={!draft.trim()}>Add</Button>
                  <Button variant="ghost" size="sm" onClick={() => { setAdding(null); setDraft(''); }}>Cancel</Button>
                </form>
              )}
            </section>
          ))}
        </div>

        {selected.length > 0 && (
          <div className="it-bulk" role="toolbar" aria-label="Actions for selected issues">
            <strong aria-live="polite">{selected.length} selected</strong>
            <Menu trigger={<Button variant="ghost" size="sm">Status</Button>} groups={[statusActions(selected)]} />
            <Menu trigger={<Button variant="ghost" size="sm">Priority</Button>} groups={[priorityActions(selected)]} />
            <Menu trigger={<Button variant="ghost" size="sm">Assign</Button>} groups={[assigneeActions(selected)]} />
            <Button variant="ghost" size="sm" onClick={() => remove(selected)}>Delete</Button>
            <Button variant="ghost" size="sm" aria-label="Clear selection" onClick={() => setSelected([])}><CloseIcon /></Button>
          </div>
        )}
      </main>

      <Drawer
        size="lg"
        title={open?.title ?? ''}
        description={open?.id}
        open={!!open}
        onOpenChange={(o) => { if (!o) setOpenId(null); }}
        footer={open && <><Button variant="ghost" onClick={() => remove([open.id])}>Delete</Button><Button variant="secondary" onClick={() => { navigator.clipboard?.writeText(open.id); toast({ title: `${open.id} copied` }); }}>Copy ID</Button></>}
      >
        {open && (
          <>
            <div className="it-props">
              <Select size="sm" label="Status" value={open.status} onValueChange={(v) => v && update([open.id], { status: v as Status })} options={Object.entries(statuses).map(([value, label]) => ({ value, label }))} />
              <Select size="sm" label="Priority" value={open.priority} onValueChange={(v) => v && update([open.id], { priority: v as Priority })} options={Object.entries(priorities).map(([value, label]) => ({ value, label }))} />
              <Select size="sm" label="Assignee" value={open.assignee ?? 'none'} onValueChange={(v) => update([open.id], { assignee: v === 'none' ? null : v })} options={[...people.map((p) => ({ value: p, label: p })), { value: 'none', label: 'Unassigned' }]} />
            </div>
            <Input label="Title" value={open.title} onValueChange={(v) => update([open.id], { title: v })} />
            <Textarea label="Description" rows={8} placeholder="What happened, what did you expect, and how can someone reproduce it?" value={open.description ?? ''} onChange={(e) => update([open.id], { description: e.target.value })} />
            <h3 className="it-activity-title">Activity</h3>
            <ul className="it-activity">
              {open.comments.length === 0 && <li className="it-muted">No comments yet.</li>}
              {open.comments.map((c, n) => (
                <li key={n}><Avatar name={c.author} size="sm" tinted /><p><strong>{c.author}</strong> <span className="it-muted">{c.when}</span><br />{c.body}</p></li>
              ))}
            </ul>
            <form className="it-comment" onSubmit={(e) => { e.preventDefault(); if (!comment.trim()) return; update([open.id], { comments: [...open.comments, { author: me, body: comment.trim(), when: 'just now' }] }); setComment(''); }}>
              <Textarea label="Comment" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) e.currentTarget.form?.requestSubmit(); }} description="⌘ Enter to send" />
              <Button type="submit" size="sm" disabled={!comment.trim()}>Comment</Button>
            </form>
          </>
        )}
      </Drawer>
    </div>
  );
}
