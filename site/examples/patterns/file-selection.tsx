/**
 * Selection and multi-selection.
 * Desktop: tick boxes, Shift for a range, ⌘A for all, Escape to clear.
 * Phone: a Select mode (or long press) with the actions pinned to the bottom.
 */
import { useEffect, useRef, useState } from 'react';
import { ActionSheet, Button, Checkbox, Dialog, DownloadIcon, EmptyState, FileIcon, FolderIcon, GridIcon, RadioGroup, RowsIcon, ToggleGroup, TopBar, TrashIcon, useCompact, useToast, CheckIcon } from '../../../src';
import './file-selection.css';

type Item = { id: string; name: string; size: number; folder: string };
const initial: Item[] = [
  ['Onboarding flows.fig', 18.4], ['Brand photography.zip', 240], ['Usability notes.pdf', 1.2], ['App store copy.docx', 0.4],
  ['Launch film.mp4', 512], ['Icon set.svg', 0.8], ['Research synthesis.pdf', 3.6], ['Pricing model.xlsx', 0.9],
].map(([name, size], i) => ({ id: `f${i}`, name: name as string, size: size as number, folder: 'All files' }));
const folders = ['Archive', 'Marketing', 'Research'];
const mb = (n: number) => `${n.toFixed(1)} MB`;

export default function FileSelection() {
  const compact = useCompact();
  const { toast } = useToast();
  const [items, setItems] = useState(initial);
  const [selected, setSelected] = useState<string[]>([]);
  const [mode, setMode] = useState(false);
  const [view, setView] = useState('grid');
  const [moving, setMoving] = useState(false);
  const [folder, setFolder] = useState('');
  const anchor = useRef<string | null>(null);
  const press = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const held = useRef(false);

  const shown = items.filter((i) => i.folder === 'All files');
  const chosen = shown.filter((i) => selected.includes(i.id));
  const selecting = compact ? mode : chosen.length > 0;
  const done = () => { setSelected([]); setMode(false); };

  const toggle = (id: string, range = false) => {
    if (range && anchor.current) {
      const ids = shown.map((i) => i.id);
      const [a, b] = [ids.indexOf(anchor.current), ids.indexOf(id)].sort((x, y) => x - y);
      setSelected((s) => [...new Set([...s, ...ids.slice(a, b! + 1)])]);
    } else setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    anchor.current = id;
  };
  const act = (title: string, next: Item[]) => {
    const before = items;
    setItems(next);
    done();
    toast({ title, action: { label: 'Undo', onClick: () => setItems(before) } });
  };
  const files = `${chosen.length} ${chosen.length === 1 ? 'file' : 'files'}`;
  const remove = () => act(`${files} deleted`, items.filter((i) => !selected.includes(i.id)));
  const move = () => { act(`${files} moved to ${folder}`, items.map((i) => (selected.includes(i.id) ? { ...i, folder } : i))); setMoving(false); };
  const download = () => { toast({ title: `Preparing ${files}`, description: mb(chosen.reduce((s, i) => s + i.size, 0)) }); done(); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('[role="dialog"]')) return;
      if (e.key === 'Escape') done();
      if ((e.metaKey || e.ctrlKey) && e.key === 'a') { e.preventDefault(); setSelected(shown.map((i) => i.id)); setMode(true); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const bulk = (
    <>
      <Button variant="secondary" size="sm" iconStart={<DownloadIcon />} disabled={!chosen.length} onClick={download}>Download</Button>
      <Button variant="secondary" size="sm" iconStart={<FolderIcon />} disabled={!chosen.length} onClick={() => { setFolder(''); setMoving(true); }}>Move</Button>
      {compact
        ? <ActionSheet title={`Delete ${files}?`} actions={[{ label: 'Delete', destructive: true, onSelect: remove }]} trigger={<Button variant="secondary" size="sm" iconStart={<TrashIcon />} disabled={!chosen.length}>Delete</Button>} />
        : <Button variant="secondary" size="sm" iconStart={<TrashIcon />} onClick={remove}>Delete</Button>}
    </>
  );

  return (
    <div className="fs">
      {compact && (
        <TopBar
          headingLevel={1}
          title={mode ? `${chosen.length} selected` : 'Design files'}
          leading={mode ? <Button variant="ghost" size="sm" onClick={done}>Cancel</Button> : undefined}
          actions={mode
            ? <Button variant="ghost" size="sm" onClick={() => setSelected(chosen.length === shown.length ? [] : shown.map((i) => i.id))}>{chosen.length === shown.length ? 'None' : 'All'}</Button>
            : <Button variant="ghost" size="sm" disabled={!shown.length} onClick={() => setMode(true)}>Select</Button>}
        />
      )}
      <main className="fs-page" tabIndex={0}>
        {!compact && (
          <header className="fs-head">
            <h1>Design files</h1>
            <ToggleGroup aria-label="Layout" value={[view]} onValueChange={(v) => v[0] && setView(v[0])} options={[{ value: 'grid', label: 'Grid', icon: <GridIcon />, iconOnly: true }, { value: 'rows', label: 'List', icon: <RowsIcon />, iconOnly: true }]} />
          </header>
        )}
        {!compact && shown.length > 0 && (
          <div className="fs-bar" role="toolbar" aria-label="Selection">
            <Checkbox label={chosen.length ? `${files} selected · ${mb(chosen.reduce((s, i) => s + i.size, 0))}` : `Select all ${shown.length}`} checked={chosen.length === shown.length} indeterminate={chosen.length > 0 && chosen.length < shown.length} onCheckedChange={(on) => setSelected(on ? shown.map((i) => i.id) : [])} />
            {selecting ? <>{bulk}<Button variant="ghost" size="sm" onClick={done}>Clear</Button></> : <span className="fs-muted">Shift-click selects a range</span>}
          </div>
        )}
        {shown.length === 0 ? (
          <EmptyState icon={<FileIcon variant="outline" />} title="No files here" description="Everything has been moved or deleted." actions={<Button variant="secondary" onClick={() => setItems(initial)}>Restore sample files</Button>} />
        ) : (
          <ul className="fs-items" data-view={compact ? 'rows' : view}>
            {shown.map((i) => {
              const on = selected.includes(i.id);
              return (
                <li key={i.id} data-selected={on || undefined}>
                  <button
                    type="button"
                    className="fs-item ds-focusable"
                    aria-pressed={selecting ? on : undefined}
                    onPointerDown={() => { held.current = false; if (compact && !mode) press.current = setTimeout(() => { held.current = true; setMode(true); setSelected([i.id]); }, 450); }}
                    onPointerUp={() => clearTimeout(press.current)}
                    onPointerLeave={() => clearTimeout(press.current)}
                    onPointerCancel={() => clearTimeout(press.current)}
                    onContextMenu={(e) => e.preventDefault()}
                    onClick={(e) => {
                      if (held.current) return;
                      if (selecting || e.shiftKey || e.metaKey || e.ctrlKey) toggle(i.id, e.shiftKey);
                      else toast({ title: `Opens ${i.name}`, timeout: 2000 });
                    }}
                  >
                    <span className="fs-art" aria-hidden="true">{selecting && compact ? <span className="fs-mark" data-on={on || undefined}>{on && <CheckIcon />}</span> : <FileIcon />}</span>
                    <span className="fs-name">{i.name}</span>
                    <span className="fs-muted">{mb(i.size)}</span>
                  </button>
                  {!compact && <span className="fs-check"><Checkbox label={<span className="fs-sr">Select {i.name}</span>} checked={on} onCheckedChange={() => toggle(i.id)} /></span>}
                </li>
              );
            })}
          </ul>
        )}
      </main>
      {compact && mode && <footer className="fs-actions" role="toolbar" aria-label="Selection">{bulk}</footer>}
      <Dialog size="sm" open={moving} onOpenChange={setMoving} title={`Move ${files}`} footer={<Button disabled={!folder} onClick={move}>Move here</Button>}>
        <RadioGroup label="Folder" variant="card" value={folder} onValueChange={setFolder} options={folders.map((f) => ({ value: f, label: f, meta: `${items.filter((i) => i.folder === f).length} files` }))} />
      </Dialog>
    </div>
  );
}
