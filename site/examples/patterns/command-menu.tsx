/**
 * Every action, three ways: command menu, row menu, right-click.
 * Desktop: ⌘K opens commands for the highlighted document; right-click a row.
 * Phone: the row button opens an action sheet; a floating button opens commands.
 */
import { useEffect, useState, type KeyboardEvent } from 'react';
import { ActionSheet, AlertDialog, Button, ContextMenu, CopyIcon, Dialog, EditIcon, EmptyState, Fab, FileIcon, Input, LinkIcon, ListGroup, ListRow, Menu, MoreIcon, PlusIcon, SearchIcon, StarIcon, TrashIcon, useCompact, useToast } from '../../../src';
import './command-menu.css';

type Doc = { id: string; title: string; owner: string; edited: string; starred: boolean };
type Command = { group: string; label: string; shortcut?: string; run: () => void };

const initial: Doc[] = [
  { id: 'd1', title: 'Q1 mobile roadmap', owner: 'Priya Raman', edited: '2 hours ago', starred: true },
  { id: 'd2', title: 'Offline mode research', owner: 'Tomás Ortega', edited: 'Yesterday', starred: false },
  { id: 'd3', title: 'Search ranking proposal', owner: 'Elena Voss', edited: '3 days ago', starred: false },
  { id: 'd4', title: 'Release checklist', owner: 'Marcus Chen', edited: 'Last week', starred: false },
];

export default function CommandMenu() {
  const compact = useCompact();
  const { toast } = useToast();
  const [docs, setDocs] = useState(initial);
  const [current, setCurrent] = useState('d1');
  const [palette, setPalette] = useState(false);
  const [query, setQuery] = useState('');
  const [at, setAt] = useState(0);
  const [renaming, setRenaming] = useState<Doc | null>(null);
  const [title, setTitle] = useState('');
  const [doomed, setDoomed] = useState<Doc | null>(null);
  const [confirming, setConfirming] = useState(false);

  const selected = docs.find((d) => d.id === current) ?? docs[0];
  const star = (doc: Doc) => setDocs((all) => all.map((d) => (d.id === doc.id ? { ...d, starred: !d.starred } : d)));
  const create = () => {
    const id = `d${Date.now()}`;
    setDocs((all) => [{ id, title: 'Untitled document', owner: 'Priya Raman', edited: 'Just now', starred: false }, ...all]);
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
    const all = actions(doc).map(({ destructive, ...a }) => ({ ...a, variant: destructive ? ('destructive' as const) : undefined }));
    return [all.slice(0, 4), all.slice(4)];
  };

  const commands: Command[] = [
    ...(selected ? actions(selected).map((a) => ({ group: selected.title, label: a.label, run: a.onSelect })) : []),
    { group: 'Workspace', label: 'New document', run: create },
    ...docs.map((d) => ({ group: 'Go to', label: d.title, run: () => setCurrent(d.id) })),
  ];
  const matches = commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()));
  const openPalette = () => { setQuery(''); setAt(0); setPalette(true); };
  const run = (c: Command) => { setPalette(false); c.run(); };
  const onKeys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = (at + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
      setAt(next);
      document.getElementById(`cm-${next}`)?.scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter' && matches[at]) { e.preventDefault(); run(matches[at]); }
  };

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="cm">
      <main className="cm-page">
        <header className="cm-head">
          <div><h1>Documents</h1><p className="cm-muted">Mobile team · {docs.length}</p></div>
          {!compact && <>
            <Button variant="secondary" size="sm" iconStart={<SearchIcon />} onClick={openPalette}>Commands <kbd>⌘K</kbd></Button>
            <Button size="sm" iconStart={<PlusIcon />} onClick={create}>New document</Button>
          </>}
        </header>
        {docs.length === 0 ? (
          <EmptyState icon={<FileIcon />} title="No documents" description="Write the first one for your team." actions={<Button onClick={create}>New document</Button>} />
        ) : compact ? (
          <ListGroup>
            {docs.map((d) => (
              <ListRow
                key={d.id}
                leading={<FileIcon />}
                title={d.starred ? `${d.title} ★` : d.title}
                subtitle={`${d.owner} · ${d.edited}`}
                trailing={<span onPointerDown={() => setCurrent(d.id)}><ActionSheet title={d.title} actions={actions(d)} trigger={<Button variant="ghost" iconOnly aria-label={`Actions for ${d.title}`} iconStart={<MoreIcon />} />} /></span>}
              />
            ))}
          </ListGroup>
        ) : (
          <ul className="cm-rows">
            {docs.map((d) => (
              <ContextMenu key={d.id} groups={groups(d)}>
                <li data-current={d.id === selected?.id || undefined} onContextMenu={() => setCurrent(d.id)} onPointerEnter={() => setCurrent(d.id)} onFocus={() => setCurrent(d.id)}>
                  <FileIcon />
                  <a className="ds-focusable" href={`#${d.id}`}>{d.title}</a>
                  {d.starred && <span className="cm-star" role="img" aria-label="Starred"><StarIcon /></span>}
                  <span className="cm-muted cm-owner">{d.owner}</span>
                  <span className="cm-muted cm-when">{d.edited}</span>
                  <Menu align="end" groups={groups(d)} trigger={<Button variant="ghost" size="sm" iconOnly aria-label={`Actions for ${d.title}`} iconStart={<MoreIcon />} />} />
                </li>
              </ContextMenu>
            ))}
          </ul>
        )}
        {!compact && docs.length > 0 && <p className="cm-muted cm-hint">Right-click a document, or press <kbd>⌘K</kbd> for the highlighted one.</p>}
      </main>
      {compact && <Fab className="cm-fab" label="Commands" icon={<SearchIcon />} onClick={openPalette} />}

      <Dialog open={palette} onOpenChange={setPalette} title="Commands">
        <div className="cm-palette">
          <Input label="Type a command or document" role="combobox" aria-expanded="true" aria-controls="cm-list" aria-activedescendant={matches[at] ? `cm-${at}` : undefined} autoComplete="off" autoFocus={!compact} value={query} onValueChange={(v) => { setQuery(v); setAt(0); }} onKeyDown={onKeys} />
          <ul id="cm-list" role="listbox" aria-label="Commands">
            {matches.map((c, i) => (
              <li key={`${c.group}-${c.label}`} role="presentation">
                {c.group !== matches[i - 1]?.group && <p className="cm-group" aria-hidden="true">{c.group}</p>}
                <div id={`cm-${i}`} role="option" aria-selected={i === at} onPointerMove={() => setAt(i)} onClick={() => run(c)}>{c.label}</div>
              </li>
            ))}
          </ul>
          {matches.length === 0 && <p className="cm-muted" role="status">No command matches “{query}”.</p>}
        </div>
      </Dialog>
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
