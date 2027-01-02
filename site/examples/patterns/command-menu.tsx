/**
 * Every action, four ways: command menu, single keys, row menu, right-click.
 * Desktop: ⌘K opens commands for the highlighted document, shown in the panel beside the list.
 * Phone: the row button opens an action sheet; a floating button opens commands.
 */
import { useEffect, useState } from 'react';
import { ActionSheet, AlertDialog, Avatar, Badge, Button, Command, ContextMenu, CopyIcon, Dialog, EditIcon, EmptyState, Fab, FileIcon, Input, LinkIcon, ListGroup, ListRow, Menu, Kbd, Tabs, MoreIcon, PlusIcon, SearchIcon, StarIcon, TrashIcon, useCompact, useToast } from '../../../src';
import './command-menu.css';

type Doc = { id: string; title: string; owner: string; edited: string; starred: boolean; team: string; summary: string };

const initial: Doc[] = [
  { id: 'd1', title: 'Q1 mobile roadmap', owner: 'Priya Raman', edited: '2 hours ago', starred: true, team: 'Mobile', summary: 'Three bets for the quarter: offline trips, faster search and a checkout that survives bad connections.' },
  { id: 'd2', title: 'Offline mode research', owner: 'Tomás Ortega', edited: 'Yesterday', starred: false, team: 'Mobile', summary: 'Notes from nine interviews. Travellers want their boarding pass and address before anything else.' },
  { id: 'd3', title: 'Search ranking proposal', owner: 'Elena Voss', edited: '3 days ago', starred: false, team: 'Search', summary: 'Rank by total price including fees, then by rating. Includes the experiment plan.' },
  { id: 'd4', title: 'Release checklist', owner: 'Marcus Chen', edited: 'Last week', starred: false, team: 'Platform', summary: 'The steps before every app release, from the feature freeze to the store listing.' },
];
/** Single keys act on the highlighted document. The same letters are shown in every menu. */
const keys: Record<string, string> = { Rename: 'R', 'Add star': 'S', 'Remove star': 'S', Duplicate: 'D', 'Copy link': 'L', Delete: '⌫' };

export default function CommandMenu() {
  const compact = useCompact();
  const { toast } = useToast();
  const [docs, setDocs] = useState(initial);
  const [current, setCurrent] = useState('d1');
  const [palette, setPalette] = useState(false);
  const [tab, setTab] = useState('all');
  const [renaming, setRenaming] = useState<Doc | null>(null);
  const [title, setTitle] = useState('');
  const [doomed, setDoomed] = useState<Doc | null>(null);
  const [confirming, setConfirming] = useState(false);

  const selected = docs.find((d) => d.id === current) ?? docs[0];
  const star = (doc: Doc) => setDocs((all) => all.map((d) => (d.id === doc.id ? { ...d, starred: !d.starred } : d)));
  const create = () => {
    const id = `d${Date.now()}`;
    setDocs((all) => [{ id, title: 'Untitled document', owner: 'Priya Raman', edited: 'Just now', starred: false, team: 'Mobile', summary: 'Nothing written yet.' }, ...all]);
    setCurrent(id);
  };
  const duplicate = (doc: Doc) => {
    const id = `d${Date.now()}`;
    setDocs((all) => all.flatMap((d) => (d.id === doc.id ? [d, { ...d, id, title: `${d.title} copy`, edited: 'Just now', starred: false }] : [d])));
    toast({ title: 'Duplicated', timeout: 2000 });
  };
  const copyLink = (doc: Doc) => { void navigator.clipboard?.writeText(`${location.origin}/docs/${doc.id}`); toast({ title: 'Link copied', timeout: 2000 }); };
  const rename = (doc: Doc) => { setTitle(doc.title); setRenaming(doc); };
  const askDelete = (doc: Doc) => { setDoomed(doc); setConfirming(true); };
  const remove = () => {
    const before = docs;
    setDocs(docs.filter((d) => d.id !== doomed!.id));
    setConfirming(false);
    toast({ title: `${doomed!.title} deleted`, action: { label: 'Undo', onClick: () => setDocs(before) } });
  };

  /** One list of actions per document, so every surface offers the same things. */
  const actions = (doc: Doc) => [
    { label: 'Rename', icon: <EditIcon />, onSelect: () => rename(doc) },
    { label: doc.starred ? 'Remove star' : 'Add star', icon: <StarIcon />, onSelect: () => star(doc) },
    { label: 'Duplicate', icon: <CopyIcon />, onSelect: () => duplicate(doc) },
    { label: 'Copy link', icon: <LinkIcon />, onSelect: () => copyLink(doc) },
    { label: 'Delete', icon: <TrashIcon />, destructive: true, onSelect: () => askDelete(doc) },
  ];
  const groups = (doc: Doc) => {
    const all = actions(doc).map(({ destructive, ...a }) => ({ ...a, shortcut: keys[a.label], variant: destructive ? ('destructive' as const) : undefined }));
    return [all.slice(0, 4), all.slice(4)];
  };

  // The palette acts on the highlighted document first, then the workspace.
  const commands = [
    ...(selected ? [{ label: 'This document', items: actions(selected).map((a) => ({ id: `act-${a.label}`, label: a.label, icon: a.icon, shortcut: [keys[a.label]!], onSelect: a.onSelect })) }] : []),
    { label: 'Workspace', items: [{ id: 'new', label: 'New document', icon: <PlusIcon />, shortcut: ['N'], keywords: 'create write', onSelect: create }] },
    { label: 'Go to', items: docs.map((d) => ({ id: d.id, label: d.title, icon: <FileIcon />, path: d.team, onSelect: () => { setTab('all'); setCurrent(d.id); } })) },
  ];
  const openPalette = () => setPalette(true);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
      if (compact || !selected || e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).closest?.('input, textarea, [role="dialog"], [role="menu"]')) return;
      if (e.key.toLowerCase() === 'n') return create();
      const hit = actions(selected).find((a) => keys[a.label] === (e.key === 'Backspace' ? '⌫' : e.key.toUpperCase()));
      if (hit) { e.preventDefault(); hit.onSelect(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const shown = tab === 'starred' ? docs.filter((d) => d.starred) : docs;
  const sections = [{ label: 'Starred', items: shown.filter((d) => d.starred) }, { label: tab === 'starred' ? '' : 'Recent', items: shown.filter((d) => !d.starred) }].filter((g) => g.items.length);

  const list = sections.length === 0 ? (
    <EmptyState icon={<StarIcon />} title={docs.length ? 'No starred documents' : 'No documents'} description={docs.length ? 'Star the ones you return to, and they appear here.' : 'Write the first one for your team.'} actions={<Button variant="secondary" onClick={docs.length ? () => setTab('all') : create}>{docs.length ? 'Show all' : 'New document'}</Button>} />
  ) : sections.map((g) => (
    <section key={g.label} aria-label={g.label}>
      <h2 className="cm-group">{g.label}<span>{g.items.length}</span></h2>
      {compact ? (
        <ListGroup>
          {g.items.map((d) => (
            <ListRow
              key={d.id}
              leading={<FileIcon />}
              title={d.title}
              subtitle={`${d.owner} · ${d.edited}`}
              trailing={<span onPointerDown={() => setCurrent(d.id)}><ActionSheet title={d.title} actions={actions(d)} trigger={<Button variant="ghost" iconOnly aria-label={`Actions for ${d.title}`} iconStart={<MoreIcon />} />} /></span>}
            />
          ))}
        </ListGroup>
      ) : (
        <ul className="cm-rows">
          {g.items.map((d) => (
            <ContextMenu key={d.id} groups={groups(d)}>
              <li data-current={d.id === selected?.id || undefined} onContextMenu={() => setCurrent(d.id)} onClick={() => setCurrent(d.id)} onFocus={() => setCurrent(d.id)}>
                <FileIcon />
                <a className="ds-focusable" href={`#${d.id}`}>{d.title}</a>
                <Badge size="sm" appearance="outline" className="cm-team">{d.team}</Badge>
                <span className="cm-muted cm-when">{d.edited}</span>
                <Avatar name={d.owner} size="xs" tinted />
                <Menu align="end" groups={groups(d)} trigger={<Button variant="ghost" size="sm" iconOnly aria-label={`Actions for ${d.title}`} iconStart={<MoreIcon />} />} />
              </li>
            </ContextMenu>
          ))}
        </ul>
      )}
    </section>
  ));

  return (
    <div className="cm">
      <header className="cm-head">
        <h1 className="ds-text-title">Documents</h1>
        {!compact && <>
          <Button variant="secondary" size="sm" className="cm-search" iconStart={<SearchIcon />} onClick={openPalette}>Search or run a command<Kbd keys={['⌘', 'K']} aria-hidden="true" /></Button>
          <Button size="sm" iconStart={<PlusIcon />} onClick={create}>New document</Button>
        </>}
      </header>
      <div className="cm-body">
        <main className="cm-page" tabIndex={0}>
          <Tabs aria-label="Documents to show" value={tab} onValueChange={setTab} items={[{ value: 'all', label: 'All', count: docs.length, content: list }, { value: 'starred', label: 'Starred', count: docs.filter((d) => d.starred).length, content: list }]} />
        </main>
        {!compact && selected && (
          <aside className="cm-aside" aria-label={`Selected: ${selected.title}`}>
            <h2>{selected.title}</h2>
            <p className="cm-muted">{selected.summary}</p>
            <p className="cm-by"><Avatar name={selected.owner} size="xs" tinted />{selected.owner}<span className="cm-muted">edited {selected.edited.toLowerCase()}</span></p>
            <ul className="cm-actions" aria-label="Actions">
              {actions(selected).map((a) => (
                <li key={a.label}><Button variant="ghost" size="sm" fullWidth iconStart={a.icon} onClick={a.onSelect}>{a.label}<Kbd aria-hidden="true">{keys[a.label]}</Kbd></Button></li>
              ))}
            </ul>
            <p className="cm-muted cm-hint">Every action here is also in <Kbd keys={['⌘', 'K']} />, the row menu and right-click.</p>
          </aside>
        )}
      </div>
      {compact && <Fab className="cm-fab" label="Commands" icon={<SearchIcon />} onClick={openPalette} />}

      <Command title="Commands" placeholder="Type a command or search documents" context={selected?.title} open={palette} onOpenChange={setPalette} groups={commands} />
      <Dialog size="sm" open={renaming !== null} onOpenChange={(o) => !o && setRenaming(null)} title="Rename document">
        <form className="cm-palette" onSubmit={(e) => { e.preventDefault(); if (!title.trim()) return; setDocs(docs.map((d) => (d.id === renaming!.id ? { ...d, title: title.trim(), edited: 'Just now' } : d))); setRenaming(null); }}>
          <Input label="Title" autoFocus value={title} onValueChange={setTitle} error={title.trim() ? undefined : 'A document needs a title.'} />
          <Button type="submit" disabled={!title.trim()}>Save</Button>
        </form>
      </Dialog>
      <AlertDialog open={confirming} onOpenChange={setConfirming} title="Delete this document?" message={`“${doomed?.title}” is removed for the whole team.`} actions={[{ label: 'Cancel', role: 'cancel' }, { label: 'Delete', role: 'destructive', onSelect: remove }]} />
    </div>
  );
}
