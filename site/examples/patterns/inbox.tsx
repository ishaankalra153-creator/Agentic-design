/**
 * Triage: read, act, move on.
 * Desktop: grouped notifications beside the item, with its properties and activity.
 * J and K move, E archives. Phone: swipeable rows, then a screen per item.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { ActionSheet, ArchiveIcon, Avatar, Badge, Button, CalendarIcon, ChatIcon, CheckIcon, ClockIcon, EmptyState, FileIcon, GridIcon, InboxIcon, Kbd, ListGroup, ListRow, Menu, SegmentedControl, Select, Textarea, TopBar, UserIcon, useCompact, useToast } from '../../../src';
import './inbox.css';

type Kind = 'assigned' | 'mention' | 'review' | 'status';
type Entry = { from: string; at: string; text: string; event?: boolean };
type Thread = {
  id: string; kind: Kind; from: string; title: string; summary: string; key: string; project: string; at: string; day: 'Today' | 'Yesterday' | 'Earlier'; unread: boolean;
  description: string; status: string; priority: string; assignee: string; due: string; labels: string[]; activity: Entry[];
};

const kinds: Record<Kind, { label: string; icon: ReactNode }> = {
  assigned: { label: 'Assigned to you', icon: <UserIcon /> },
  mention: { label: 'Mentioned you', icon: <ChatIcon /> },
  review: { label: 'Review moved', icon: <CalendarIcon /> },
  status: { label: 'Status changed', icon: <CheckIcon /> },
};
const statuses = ['Backlog', 'Todo', 'In progress', 'In review', 'Done'].map((v) => ({ value: v, label: v }));
const priorities = ['Urgent', 'High', 'Medium', 'Low'].map((v) => ({ value: v, label: v }));

const initial: Thread[] = [
  { id: 'n1', kind: 'assigned', from: 'Marcus Chen', title: 'Payment fails when the address has an emoji', summary: 'Marcus assigned this to you', key: 'MOB-412', project: 'Checkout', at: '12m', day: 'Today', unread: true,
    description: 'Card payments return a 422 when the billing address contains an emoji. It reproduces on staging with any saved card.', status: 'Todo', priority: 'Urgent', assignee: 'Priya Raman', due: '5 Jan', labels: ['Bug', 'Payments'],
    activity: [
      { from: 'Marcus Chen', at: '2h', text: 'created the issue', event: true },
      { from: 'Marcus Chen', at: '14m', text: 'set priority to Urgent', event: true },
      { from: 'Marcus Chen', at: '12m', text: 'I have a reproduction on staging, but I am not sure whether we should strip them or fix the encoding.' },
    ] },
  { id: 'n2', kind: 'mention', from: 'Elena Voss', title: 'Search results copy is ready', summary: 'Elena mentioned you in a comment', key: 'MOB-398', project: 'Search', at: '1h', day: 'Today', unread: true,
    description: 'Rewrite the result card and empty state strings so the total price is clear before someone opens a listing.', status: 'In review', priority: 'Medium', assignee: 'Elena Voss', due: '8 Jan', labels: ['Content'],
    activity: [
      { from: 'Elena Voss', at: '1d', text: 'moved this to In review', event: true },
      { from: 'Elena Voss', at: '1h', text: 'Final strings are in the doc. @Priya the only open question is whether “fees included” goes on every card or once at the top.' },
    ] },
  { id: 'n3', kind: 'review', from: 'Aisha Bello', title: 'Offline states design review', summary: 'Aisha moved it to Thursday, 15:00', key: 'DES-57', project: 'Mobile app', at: '3h', day: 'Today', unread: false,
    description: 'Walk through boarding pass, trip detail and search with no connection. Decide what is cached and what is greyed out.', status: 'In progress', priority: 'High', assignee: 'Tomás Ortega', due: '7 Jan', labels: ['Design'],
    activity: [
      { from: 'Aisha Bello', at: '3h', text: 'changed the due date from 5 Jan to 7 Jan', event: true },
      { from: 'Aisha Bello', at: '3h', text: 'Thursday at 15:00 gives Tomás time to finish the offline states. Shout if that clashes.' },
    ] },
  { id: 'n4', kind: 'status', from: 'Tomás Ortega', title: 'Boarding pass does not refresh on gate change', summary: 'Tomás marked this as Done', key: 'MOB-421', project: 'Mobile app', at: '1d', day: 'Yesterday', unread: false,
    description: 'The pass keeps the old gate until the app is restarted. Refresh it when the push notification arrives.', status: 'Done', priority: 'High', assignee: 'Tomás Ortega', due: '2 Jan', labels: ['Bug'],
    activity: [
      { from: 'Tomás Ortega', at: '1d', text: 'merged the fix and marked this Done', event: true },
      { from: 'Tomás Ortega', at: '1d', text: 'It refreshes on gate changes now. I will watch the error rate over the weekend.' },
    ] },
  { id: 'n5', kind: 'mention', from: 'Wen Li', title: 'Dark mode screenshots for the store listing', summary: 'Wen asked which devices to capture', key: 'MKT-18', project: 'Launch', at: '3d', day: 'Earlier', unread: false,
    description: 'Six screenshots per platform in light and dark, using the Lisbon sample trip.', status: 'Backlog', priority: 'Low', assignee: 'Wen Li', due: '15 Jan', labels: ['Marketing'],
    activity: [{ from: 'Wen Li', at: '3d', text: '@Priya should I capture the small phone too, or only the two large sizes?' }] },
];
const days = ['Today', 'Yesterday', 'Earlier'] as const;
const snoozes = ['Later today', 'Tomorrow', 'Next week'];

const TypedAvatar = ({ t }: { t: Thread }) => (
  <span className="ib-who" data-unread={t.unread || undefined}><Avatar name={t.from} tinted /><span className="ib-kind" data-kind={t.kind} aria-hidden="true">{kinds[t.kind].icon}</span></span>
);

export default function Inbox() {
  const compact = useCompact();
  const { toast } = useToast();
  const [threads, setThreads] = useState(initial);
  const [filter, setFilter] = useState('all');
  // Beside the list there is room to show a conversation straight away.
  const [openId, setOpenId] = useState<string | null>(compact ? null : 'n1');
  const [reply, setReply] = useState('');

  const unread = threads.filter((t) => t.unread).length;
  const list = threads.filter((t) => filter === 'all' || (filter === 'mentions' ? t.kind === 'mention' : t.unread || t.id === openId));
  const open = threads.find((t) => t.id === openId);
  const update = (id: string, change: Partial<Thread>) => setThreads((all) => all.map((t) => (t.id === id ? { ...t, ...change } : t)));
  const show = (id: string) => { setOpenId(id); setReply(''); update(id, { unread: false }); };

  /** Archive and snooze both take the thread out, and both can be undone. */
  const clear = (id: string, title: string) => {
    const before = threads;
    const at = list.findIndex((t) => t.id === id);
    const next = list[at + 1] ?? list[at - 1];
    setThreads(threads.filter((t) => t.id !== id));
    if (openId === id) setOpenId(!compact && next && next.id !== id ? next.id : null);
    toast({ title, action: { label: 'Undo', onClick: () => setThreads(before) } });
  };
  const send = () => {
    if (!reply.trim() || !open) return;
    update(open.id, { activity: [...open.activity, { from: 'Priya Raman', text: reply.trim(), at: 'now' }] });
    setReply('');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).closest('input, textarea, [role="dialog"], [role="menu"]')) return;
      const at = list.findIndex((t) => t.id === openId);
      if (e.key === 'j' || e.key === 'k') { const next = list[at === -1 ? 0 : at + (e.key === 'j' ? 1 : -1)]; if (next) show(next.id); }
      if (e.key === 'e' && openId) clear(openId, 'Archived');
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  // Grouped by day, so age is read once per group rather than on every row.
  const groups = days.map((day) => ({ day, items: list.filter((t) => t.day === day) })).filter((g) => g.items.length);
  const rows = list.length ? groups.map(({ day, items }) => (
    <section key={day} className="ib-group" aria-label={day}>
      <h2 className="ib-day">{day}<span>{items.length}</span></h2>
      {compact ? (
        <ListGroup className="ib-rows">
          {items.map((t) => (
            <ListRow
              key={t.id}
              leading={<TypedAvatar t={t} />}
              title={<span className="ib-title" data-unread={t.unread || undefined}>{t.unread && <span className="ib-sr">Unread: </span>}{t.title}</span>}
              subtitle={<span className="ib-title">{t.summary} · {t.at}</span>}
              trailing={t.unread ? <span className="ib-dot" aria-hidden="true" /> : undefined}
              onPress={() => show(t.id)}
              actions={[
                { label: t.unread ? 'Read' : 'Unread', onSelect: () => update(t.id, { unread: !t.unread }) },
                { label: 'Archive', onSelect: () => clear(t.id, 'Archived') },
              ]}
              actionsLabel={`Actions for ${t.title}`}
            />
          ))}
        </ListGroup>
      ) : (
        <ul className="ib-list">
          {items.map((t) => (
            <li key={t.id}>
              <button type="button" className="ib-item ds-focusable" aria-current={t.id === openId || undefined} data-unread={t.unread || undefined} onClick={() => show(t.id)}>
                <TypedAvatar t={t} />
                <span className="ib-item-title">{t.unread && <span className="ib-sr">Unread: </span>}{t.title}</span>
                {t.unread && <span className="ib-dot" aria-hidden="true" />}
                <span className="ib-item-preview">{t.summary}</span>
                <span className="ib-item-at">{t.at}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )) : (
    <EmptyState
      icon={threads.length ? <CheckIcon variant="outline" /> : <InboxIcon variant="outline" />}
      title={threads.length ? (filter === 'mentions' ? 'No mentions' : 'Nothing unread') : 'Inbox zero'}
      description={threads.length ? 'You are up to date.' : 'New mentions and assignments arrive here.'}
      actions={threads.length ? <Button variant="secondary" onClick={() => setFilter('all')}>Show all</Button> : undefined}
    />
  );

  const toolbar = (
    <div className="ib-toolbar">
      <SegmentedControl size="sm" aria-label="Show" value={filter} onValueChange={setFilter} options={[{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread' }, { value: 'mentions', label: 'Mentions' }]} />
      <Button variant="ghost" size="sm" disabled={!unread} onClick={() => setThreads(threads.map((t) => ({ ...t, unread: false })))}>Mark all read</Button>
    </div>
  );

  const snoozeActions = (id: string) => snoozes.map((s) => ({ label: s, onSelect: () => clear(id, `Snoozed until ${s.toLowerCase()}`) }));

  const properties = open && (
    <dl className="ib-props" aria-label="Properties">
      <div><dt>Status</dt><dd><Select size="sm" label={<span className="ib-sr">Status</span>} value={open.status} options={statuses} onValueChange={(v) => v && update(open.id, { status: v })} /></dd></div>
      <div><dt>Priority</dt><dd><Select size="sm" label={<span className="ib-sr">Priority</span>} value={open.priority} options={priorities} onValueChange={(v) => v && update(open.id, { priority: v })} /></dd></div>
      <div><dt>Assignee</dt><dd className="ib-value"><Avatar name={open.assignee} size="xs" tinted />{open.assignee}</dd></div>
      <div><dt>Due</dt><dd className="ib-value"><CalendarIcon />{open.due}</dd></div>
      <div><dt>Project</dt><dd className="ib-value"><GridIcon />{open.project}</dd></div>
      <div><dt>Labels</dt><dd className="ib-value">{open.labels.map((l) => <Badge key={l} size="sm" appearance="outline">{l}</Badge>)}</dd></div>
    </dl>
  );

  // The message that raised the notification leads; replies to it and the issue's history follow.
  const [message, ...replies] = open?.activity.filter((m) => !m.event) ?? [];
  const history = open?.activity.filter((m) => m.event) ?? [];
  const conversation = open && (
    <div className="ib-detail">
      <article className="ib-thread" aria-label={open.title}>
        <header className="ib-lead">
          <h2>{open.title}</h2>
          {message && (
            <div className="ib-sender">
              <TypedAvatar t={open} />
              <p><strong>{message.from}</strong><span className="ib-muted">{kinds[open.kind].label} · {message.at === 'now' ? 'just now' : `${message.at} ago`}</span></p>
            </div>
          )}
          {message && <p className="ib-message">{message.text}</p>}
        </header>

        {replies.length > 0 && (
          <ol className="ib-replies" aria-label="Replies">
            {replies.map((m, i) => (
              <li key={i} className="ib-comment"><Avatar name={m.from} size="sm" tinted /><div><p><strong>{m.from}</strong><span className="ib-muted">{m.at}</span></p><p>{m.text}</p></div></li>
            ))}
          </ol>
        )}

        <form className="ib-reply" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <Textarea
            label={<span className="ib-sr">Reply</span>} rows={2} autoResize placeholder={`Reply to ${(message?.from ?? open.from).split(' ')[0]}…`} value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(); }}
            toolbar={<>{!compact && <span className="ib-muted ib-hint">⌘ Enter to send</span>}<Button type="submit" size="sm" disabled={!reply.trim()}>Comment</Button></>}
          />
        </form>

        <section className="ib-issue" aria-labelledby="ib-issue">
          <h3 id="ib-issue">About this issue</h3>
          <div className="ib-card">
            <p className="ib-description">{open.description}</p>
            {properties}
          </div>
        </section>

        {history.length > 0 && (
          <section aria-labelledby="ib-history">
            <h3 id="ib-history">History</h3>
            <ol className="ib-history">
              {history.map((m, i) => <li key={i}><Avatar name={m.from} size="xs" tinted /><span><strong>{m.from}</strong> {m.text}</span><span className="ib-muted">{m.at}</span></li>)}
            </ol>
          </section>
        )}
      </article>
    </div>
  );

  return (
    <div className="ib">
      {compact ? (
        open ? (
          <>
            <TopBar headingLevel={1} title={open.key} backLabel="Inbox" onBack={() => setOpenId(null)} actions={<>
              <ActionSheet title="Snooze until" actions={snoozeActions(open.id)} trigger={<Button variant="ghost" iconOnly aria-label="Snooze" iconStart={<ClockIcon />} />} />
              <Button variant="ghost" iconOnly aria-label="Archive" iconStart={<ArchiveIcon />} onClick={() => clear(open.id, 'Archived')} />
            </>} />
            <main className="ib-scroll" tabIndex={0}>{conversation}</main>
          </>
        ) : (
          <>
            <TopBar headingLevel={1} largeTitle title="Inbox" />
            <main className="ib-scroll" tabIndex={0}>{toolbar}{rows}</main>
          </>
        )
      ) : (
        <div className="ib-page">
          <nav className="ib-nav" aria-label="Workspace">
            <p className="ib-workspace"><Avatar name="Wayfare Labs" shape="square" size="sm" />Wayfare Labs</p>
            <ul>
              <li><a className="ib-link ds-focusable" href="#inbox" aria-current="page"><InboxIcon variant="outline" />Inbox{unread > 0 && <span className="ib-count">{unread}</span>}</a></li>
              <li><a className="ib-link ds-focusable" href="#issues"><FileIcon variant="outline" />Issues</a></li>
              <li><a className="ib-link ds-focusable" href="#projects"><GridIcon variant="outline" />Projects</a></li>
            </ul>
          </nav>
          <div className="ib-panel">
          <section className="ib-side" aria-label="Inbox list"><div className="ib-bar"><h1>Inbox</h1><span className="ib-grow" />{unread > 0 && <Badge size="sm">{unread} unread</Badge>}</div>{toolbar}<div className="ib-side-scroll">{rows}</div><p className="ib-keys"><Kbd>J</Kbd><Kbd>K</Kbd> move <Kbd>E</Kbd> archive</p></section>
          <main className="ib-main">
            {open && (
              <div className="ib-bar ib-actions">
                <span className="ib-crumbs">{open.project}<span aria-hidden="true">/</span><strong>{open.key}</strong></span>
                <span className="ib-grow" />
                <Menu align="end" groups={[{ label: 'Snooze until', items: snoozeActions(open.id) }]} trigger={<Button variant="ghost" size="sm" iconStart={<ClockIcon />}>Snooze</Button>} />
                <Button variant="secondary" size="sm" iconStart={<ArchiveIcon />} onClick={() => clear(open.id, 'Archived')}>Archive</Button>
              </div>
            )}
            <div className="ib-scroll">{conversation ?? <EmptyState headingLevel={2} icon={<InboxIcon variant="outline" />} title="No notification selected" />}</div>
          </main>
          </div>
        </div>
      )}
    </div>
  );
}
