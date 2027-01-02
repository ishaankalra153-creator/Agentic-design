/**
 * Triage: read, act, move on.
 * Desktop: list and conversation side by side, J and K to move, E to archive.
 * Phone: swipeable rows, then a screen per conversation with actions in reach.
 */
import { useEffect, useState } from 'react';
import { ActionSheet, ArchiveIcon, Avatar, Button, CheckIcon, ClockIcon, EmptyState, FileIcon, GridIcon, InboxIcon, Kbd, ListGroup, ListRow, Menu, SegmentedControl, TopBar, useCompact, useToast } from '../../../src';
import './inbox.css';

type Message = { from: string; text: string; at: string };
type Thread = { id: string; from: string; subject: string; context: string; at: string; unread: boolean; messages: Message[] };

const thread = (id: string, from: string, subject: string, context: string, at: string, unread: boolean, text: string): Thread => ({ id, from, subject, context, at, unread, messages: [{ from, text, at }] });
const initial: Thread[] = [
  thread('n1', 'Marcus Chen', 'Can you look at the payment bug?', 'MOB-412 · Assigned to you', '12m', true, 'It fails whenever the billing address has an emoji. I have a reproduction on staging, but I am not sure whether we should strip them or fix the encoding.'),
  thread('n2', 'Elena Voss', 'Search results copy is ready', 'MOB-398 · Mentioned you', '1h', true, 'Final strings are in the doc. The only open question is whether "fees included" goes on every card or once at the top.'),
  thread('n3', 'Aisha Bello', 'Moved the review to Thursday', 'Design review', '3h', false, 'Thursday at 15:00 gives Tomás time to finish the offline states. Shout if that clashes.'),
  thread('n4', 'Tomás Ortega', 'Boarding pass fix is merged', 'MOB-421 · Status changed', 'Yesterday', false, 'It refreshes on gate changes now. I will watch the error rate over the weekend.'),
];
const snoozes = ['Later today', 'Tomorrow', 'Next week'];

export default function Inbox() {
  const compact = useCompact();
  const { toast } = useToast();
  const [threads, setThreads] = useState(initial);
  const [filter, setFilter] = useState('all');
  // Beside the list there is room to show a conversation straight away.
  const [openId, setOpenId] = useState<string | null>(compact ? null : 'n3');
  const [reply, setReply] = useState('');

  const unread = threads.filter((t) => t.unread).length;
  const list = threads.filter((t) => filter === 'all' || t.unread || t.id === openId);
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
    update(open.id, { messages: [...open.messages, { from: 'You', text: reply.trim(), at: 'Now' }] });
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

  // Phone rows swipe. Beside a conversation, rows are denser and carry a preview.
  const rows = list.length ? (
    compact ? (
      <ListGroup className="ib-rows">
        {list.map((t) => (
          <ListRow
            key={t.id}
            leading={<span className="ib-who" data-unread={t.unread || undefined}><Avatar name={t.from} /></span>}
            title={<span className="ib-title" data-unread={t.unread || undefined}>{t.unread && <span className="ib-sr">Unread: </span>}{t.subject}</span>}
            subtitle={`${t.from} · ${t.at}`}
            onPress={() => show(t.id)}
            actions={[
              { label: t.unread ? 'Read' : 'Unread', onSelect: () => update(t.id, { unread: !t.unread }) },
              { label: 'Archive', onSelect: () => clear(t.id, 'Archived') },
            ]}
            actionsLabel={`Actions for ${t.subject}`}
          />
        ))}
      </ListGroup>
    ) : (
      <ul className="ib-list">
        {list.map((t) => (
          <li key={t.id}>
            <button type="button" className="ib-item ds-focusable" aria-current={t.id === openId || undefined} data-unread={t.unread || undefined} onClick={() => show(t.id)}>
              <Avatar name={t.from} />
              <span className="ib-item-title">{t.unread && <span className="ib-sr">Unread: </span>}{t.subject}</span>
              {t.unread && <span className="ib-dot" aria-hidden="true" />}
              <span className="ib-item-preview">{t.from}: {t.messages[t.messages.length - 1]!.text}</span>
              <span className="ib-item-at">{t.at}</span>
            </button>
          </li>
        ))}
      </ul>
    )
  ) : (
    <EmptyState
      icon={threads.length ? <CheckIcon variant="outline" /> : <InboxIcon variant="outline" />}
      title={threads.length ? 'Nothing unread' : 'Inbox zero'}
      description={threads.length ? 'You are up to date.' : 'New mentions and assignments arrive here.'}
      actions={threads.length ? <Button variant="secondary" onClick={() => setFilter('all')}>Show all</Button> : undefined}
    />
  );

  const toolbar = (
    <div className="ib-toolbar">
      <SegmentedControl size="sm" aria-label="Show" value={filter} onValueChange={setFilter} options={[{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread' }]} />
      <Button variant="ghost" size="sm" disabled={!unread} onClick={() => setThreads(threads.map((t) => ({ ...t, unread: false })))}>Mark all read</Button>
    </div>
  );

  const snoozeActions = (id: string) => snoozes.map((s) => ({ label: s, onSelect: () => clear(id, `Snoozed until ${s.toLowerCase()}`) }));

  const conversation = open && (
    <article className="ib-thread" aria-label={open.subject}>
      <header>
        <p className="ib-context">{open.context}</p>
        <h2>{open.subject}</h2>
      </header>
      <ol className="ib-messages">
        {open.messages.map((m, i) => (
          <li key={i}><div className="ib-from"><Avatar name={m.from} size="sm" /><strong>{m.from}</strong><span className="ib-muted">{m.at}</span></div><p>{m.text}</p></li>
        ))}
      </ol>
      <form className="ib-reply" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <textarea aria-label="Reply" rows={2} placeholder="Reply…" value={reply} onChange={(e) => setReply(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(); }} />
        <div><span className="ib-muted">{compact ? '' : '⌘ Enter to send'}</span><Button type="submit" size="sm" disabled={!reply.trim()}>Send</Button></div>
      </form>
    </article>
  );

  return (
    <div className="ib">
      {compact ? (
        open ? (
          <>
            <TopBar headingLevel={1} title={open.from} backLabel="Inbox" onBack={() => setOpenId(null)} actions={<>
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
          <section className="ib-side" aria-label="Inbox list"><div className="ib-bar"><h1>Inbox</h1>{unread > 0 && <span className="ib-muted">{unread} unread</span>}</div>{toolbar}<div className="ib-side-scroll">{rows}</div><p className="ib-keys"><Kbd>J</Kbd><Kbd>K</Kbd> move <Kbd>E</Kbd> archive</p></section>
          <main className="ib-main">
            {open && (
              <div className="ib-bar ib-actions">
                <span className="ib-grow" />
                <Menu align="end" groups={[{ label: 'Snooze until', items: snoozeActions(open.id) }]} trigger={<Button variant="ghost" size="sm" iconStart={<ClockIcon />}>Snooze</Button>} />
                <Button variant="ghost" size="sm" iconStart={<ArchiveIcon />} onClick={() => clear(open.id, 'Archived')}>Archive</Button>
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
