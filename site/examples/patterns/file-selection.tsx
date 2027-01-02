/**
 * Selection and multi-selection.
 * Desktop: tick boxes, Shift for a range, ⌘A for all, Escape to clear.
 * Phone: a Select mode (or long press) with the actions pinned to the bottom.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ActionSheet, Avatar, Button, Checkbox, Dialog, DownloadIcon, EmptyState, FileIcon, FolderIcon, GridIcon, RadioGroup, RowsIcon, ToggleGroup, TopBar, TrashIcon, DocumentTextIcon, FilmIcon, PhotoIcon, SwatchIcon, TableIcon, ZipIcon, useCompact, useToast, CheckIcon, CloseIcon } from '../../../src';
import { Scene } from './shared/scenes';
import './file-selection.css';

type Item = { id: string; name: string; size: number; folder: string; edited: string; owner: string; recent: boolean };
const owners = ['Wen Li', 'Priya Raman', 'Aisha Bello', 'Marcus Chen', 'Elena Voss', 'Wen Li', 'Tomás Ortega', 'Marcus Chen', 'Priya Raman'];
const initial: Item[] = [
  ['Lisbon cover.jpg', 2.8], ['Onboarding flows.fig', 18.4], ['Brand photography.zip', 240], ['Usability notes.pdf', 1.2], ['App store copy.docx', 0.4],
  ['Launch film.mp4', 512], ['Icon set.svg', 0.8], ['Research synthesis.pdf', 3.6], ['Pricing model.xlsx', 0.9],
].map(([name, size], i) => ({ id: `f${i}`, name: name as string, size: size as number, folder: 'All files', edited: ['1 hour ago', '2 hours ago', 'Yesterday', 'Yesterday', '3 days ago', 'Last week', 'Last week', '12 Dec', '4 Dec'][i]!, owner: owners[i]!, recent: i < 5 }));
/** Each kind has its own glyph, on one quiet tile. Images show what is in them. */
const ext = (name: string) => name.split('.').pop()!;
const kinds: Record<string, { label: string; icon: ReactNode }> = {
  fig: { label: 'Figma file', icon: <SwatchIcon variant="outline" /> }, zip: { label: 'ZIP archive', icon: <ZipIcon variant="outline" /> },
  pdf: { label: 'PDF', icon: <DocumentTextIcon variant="outline" /> }, docx: { label: 'Word document', icon: <DocumentTextIcon variant="outline" /> },
  mp4: { label: 'Video', icon: <FilmIcon variant="outline" /> }, svg: { label: 'Vector image', icon: <PhotoIcon variant="outline" /> },
  xlsx: { label: 'Spreadsheet', icon: <TableIcon variant="outline" /> }, jpg: { label: 'JPEG image', icon: <PhotoIcon variant="outline" /> },
};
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
  // Checkboxes report only on/off, so Shift is read from the click that caused it.
  const shift = useRef(false);

  const shown = items.filter((i) => i.folder === 'All files');
  const chosen = shown.filter((i) => selected.includes(i.id));
  const selecting = compact ? mode : chosen.length > 0;
  const done = () => { setSelected([]); setMode(false); };

  const toggle = (id: string, range = false) => {
    if (range && anchor.current && shown.some((i) => i.id === anchor.current)) {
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
      if ((e.target as HTMLElement).closest('[role="dialog"], input:not([type="checkbox"]), textarea')) return;
      if (e.key === 'Escape') done();
      if ((e.metaKey || e.ctrlKey) && e.key === 'a') { e.preventDefault(); setSelected(shown.map((i) => i.id)); setMode(true); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const bulk = (
    <>
      <Button variant="ghost" size="sm" iconStart={<DownloadIcon />} disabled={!chosen.length} onClick={download}>Download</Button>
      <Button variant="ghost" size="sm" iconStart={<FolderIcon />} disabled={!chosen.length} onClick={() => { setFolder(''); setMoving(true); }}>Move</Button>
      {compact
        ? <ActionSheet title={`Delete ${files}?`} actions={[{ label: 'Delete', destructive: true, onSelect: remove }]} trigger={<Button variant="ghost" size="sm" iconStart={<TrashIcon />} disabled={!chosen.length}>Delete</Button>} />
        : <Button variant="ghost" size="sm" iconStart={<TrashIcon />} onClick={remove}>Delete</Button>}
    </>
  );

  const all = chosen.length === shown.length && shown.length > 0;
  const rows = compact || view === 'rows';

  const tile = (i: Item) => {
              const on = selected.includes(i.id);
              return (
                <li key={i.id} data-selected={on || undefined}>
                  <button
                    type="button"
                    className="fs-item ds-focusable"
                    aria-pressed={selecting ? on : undefined}
                    onPointerDown={() => { held.current = false; if (compact && !mode) press.current = setTimeout(() => { held.current = true; setMode(true); setSelected([i.id]); anchor.current = i.id; }, 450); }}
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
                    {selecting && compact && <span className="fs-mark" data-on={on || undefined} aria-hidden="true">{on && <CheckIcon />}</span>}
                    <span className="fs-art" aria-hidden="true">
                      {ext(i.name) === 'jpg' ? <span className="fs-thumb"><Scene place="coast" /></span> : kinds[ext(i.name)]?.icon}
                      {!rows && <span className="fs-ext">{ext(i.name)}</span>}
                    </span>
                    <span className="fs-name"><span>{i.name}</span>{rows && <span className="fs-sub">{compact ? `${mb(i.size)} · ${i.edited}` : kinds[ext(i.name)]?.label}</span>}</span>
                    {!compact && rows && <span className="fs-meta fs-owner"><Avatar name={i.owner} size="xs" tinted />{i.owner}</span>}
                    {!compact && <span className="fs-meta fs-size">{mb(i.size)}</span>}
                    {!compact && rows && <span className="fs-meta fs-edited">{i.edited}</span>}
                  </button>
                  {!compact && <span className="fs-check"><Checkbox label={<span className="fs-sr">Select {i.name}</span>} checked={on} onCheckedChange={() => toggle(i.id, shift.current)} /></span>}
                </li>
              );
  };

  return (
    <div className="fs">
      {compact ? (
        <TopBar
          headingLevel={1}
          title={mode ? `${chosen.length} selected` : 'Design files'}
          leading={mode ? <Button variant="ghost" size="sm" onClick={done}>Cancel</Button> : undefined}
          actions={mode
            ? <Button variant="ghost" size="sm" onClick={() => setSelected(all ? [] : shown.map((i) => i.id))}>{all ? 'None' : 'All'}</Button>
            : <Button variant="ghost" size="sm" disabled={!shown.length} onClick={() => setMode(true)}>Select</Button>}
        />
      ) : (
        <header className="fs-head">
          <h1 className="ds-text-title">Design files</h1>
          <span className="fs-muted">{shown.length} files · {mb(shown.reduce((s, i) => s + i.size, 0))}</span>
          <span className="fs-grow" />
          <ToggleGroup aria-label="Layout" value={[view]} onValueChange={(v) => v[0] && setView(v[0])} options={[{ value: 'grid', label: 'Grid', icon: <GridIcon />, iconOnly: true }, { value: 'rows', label: 'List', icon: <RowsIcon />, iconOnly: true }]} />
        </header>
      )}
      <main className="fs-page" tabIndex={0} onClickCapture={(e) => { shift.current = e.shiftKey; }} onKeyDownCapture={(e) => { shift.current = e.shiftKey; }}>
        {!compact && !rows && shown.length > 0 && (
          <div className="fs-columns" data-view={view}>
            <span className="fs-head-check"><Checkbox label={<span className="fs-sr">Select all {shown.length} files</span>} checked={all} indeterminate={chosen.length > 0 && !all} onCheckedChange={(on) => setSelected(on ? shown.map((i) => i.id) : [])} /></span>
            {view === 'rows'
              ? <><span className="fs-col-name">Name</span><span className="fs-col fs-owner">Owner</span><span className="fs-col fs-size">Size</span><span className="fs-col fs-edited">Edited</span></>
              : <span className="fs-col-name">Select all</span>}
          </div>
        )}
        {shown.length === 0 ? (
          <EmptyState icon={<FileIcon variant="outline" />} title="No files here" description="Everything has been moved or deleted." actions={<Button variant="secondary" onClick={() => setItems(initial)}>Restore sample files</Button>} />
        ) : (
          rows ? (
            <div className="fs-table" data-selecting={selecting || undefined}>
              {!compact && shown.length > 0 && (
              <div className="fs-columns" data-view={view}>
                <span className="fs-head-check"><Checkbox label={<span className="fs-sr">Select all {shown.length} files</span>} checked={all} indeterminate={chosen.length > 0 && !all} onCheckedChange={(on) => setSelected(on ? shown.map((i) => i.id) : [])} /></span>
                {view === 'rows'
                  ? <><span className="fs-col-name">Name</span><span className="fs-col fs-owner">Owner</span><span className="fs-col fs-size">Size</span><span className="fs-col fs-edited">Edited</span></>
                  : <span className="fs-col-name">Select all</span>}
              </div>
            )}
              {[{ label: 'This week', items: shown.filter((i) => i.recent) }, { label: 'Earlier', items: shown.filter((i) => !i.recent) }].filter((g) => g.items.length).map((g) => (
                <section key={g.label} aria-label={g.label}>
                  <h2 className="fs-group">{g.label}<span>{g.items.length}</span></h2>
                  <ul className="fs-items" data-view="rows" data-selecting={selecting || undefined}>{g.items.map(tile)}</ul>
                </section>
              ))}
            </div>
          ) : <ul className="fs-items" data-view="grid" data-selecting={selecting || undefined}>{shown.map(tile)}</ul>
        )}
      </main>
      {!compact && chosen.length > 0 && (
        <div className="fs-float" role="toolbar" aria-label="Selection">
          <span className="fs-count" aria-live="polite">{files} selected</span>
          <span className="fs-muted">{mb(chosen.reduce((s, i) => s + i.size, 0))}</span>
          <span className="fs-rule" aria-hidden="true" />
          {bulk}
          <Button variant="ghost" size="sm" iconOnly aria-label="Clear selection" iconStart={<CloseIcon />} onClick={done} />
        </div>
      )}
      {compact && mode && <footer className="fs-actions" role="toolbar" aria-label="Selection">{bulk}</footer>}
      <Dialog size="sm" open={moving} onOpenChange={setMoving} title={`Move ${files}`} footer={<Button disabled={!folder} onClick={move}>Move here</Button>}>
        <RadioGroup label="Folder" variant="card" value={folder} onValueChange={setFolder} options={folders.map((f) => ({ value: f, label: f, meta: `${items.filter((i) => i.folder === f).length} files` }))} />
      </Dialog>
    </div>
  );
}
