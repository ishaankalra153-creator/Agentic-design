/**
 * Organised lists and list management.
 * Desktop: lists with thumbnails in a side column, the open list as a photo grid.
 * Phone: cover cards, then a screen per list. Each place has an actions button.
 */
import { useState, type FormEvent } from 'react';
import { ActionSheet, AlertDialog, Button, Dialog, EditIcon, EmptyState, Fab, FolderIcon, Input, Menu, MoreIcon, PinIcon, PlusIcon, RadioGroup, TabBar, HeartIcon, SearchIcon, SuitcaseIcon, UserIcon, TopBar, TrashIcon, useCompact, useToast } from '../../../src';
import { Scene, type Place as SceneKind } from './shared/scenes';
import './saved-lists.css';

type Place = { id: string; name: string; note: string };
type List = { id: string; name: string; places: Place[] };

/** Stand-in photography: each place keeps its own scene. Swap for real images. */
const pictures: Record<string, SceneKind> = { p1: 'vineyard', p2: 'lake', p3: 'barn', p4: 'surf' };
const scene = (id: string): SceneKind => pictures[id] ?? 'coast';
const Cover = ({ places }: { places: Place[] }) => (
  <span className="sl-cover" data-count={Math.min(places.length, 3)} aria-hidden="true">
    {places.length === 0 ? <span data-empty="true"><PinIcon /></span> : places.slice(0, 3).map((p) => <span key={p.id}><Scene place={scene(p.id)} /></span>)}
  </span>
);

const navItems = [
  { value: 'explore', label: 'Explore', icon: <SearchIcon variant="outline" />, activeIcon: <SearchIcon /> },
  { value: 'saved', label: 'Saved', icon: <HeartIcon variant="outline" />, activeIcon: <HeartIcon /> },
  { value: 'trips', label: 'Trips', icon: <SuitcaseIcon variant="outline" />, activeIcon: <SuitcaseIcon /> },
  { value: 'profile', label: 'Profile', icon: <UserIcon variant="outline" />, activeIcon: <UserIcon /> },
];
const initial: List[] = [
  { id: 'douro', name: 'Douro weekend', places: [
    { id: 'p1', name: 'Vineyard cottage', note: 'Pinhão · €131 a night' },
    { id: 'p2', name: 'River house with a dock', note: 'Peso da Régua · €158 a night' },
    { id: 'p3', name: 'Station guesthouse', note: 'Pinhão · €74 a night' },
  ] },
  { id: 'surf', name: 'Surf in spring', places: [{ id: 'p4', name: 'Surf studio', note: 'Ericeira · €84 a night' }] },
  { id: 'later', name: 'Someday', places: [] },
];

export default function SavedLists() {
  const compact = useCompact();
  const { toast } = useToast();
  const [lists, setLists] = useState(initial);
  const [openId, setOpenId] = useState<string | null>(null);
  const [naming, setNaming] = useState<'new' | 'rename' | null>(null);
  const [name, setName] = useState('');
  const [error, setError] = useState<string>();
  const [deleting, setDeleting] = useState(false);
  const [moving, setMoving] = useState<Place | null>(null);
  const [destination, setDestination] = useState('');

  const open = lists.find((l) => l.id === openId) ?? (compact ? undefined : lists[0]);
  const count = (l: List) => `${l.places.length} ${l.places.length === 1 ? 'place' : 'places'}`;
  const setPlaces = (id: string, places: Place[]) => setLists((all) => all.map((l) => (l.id === id ? { ...l, places } : l)));

  const startName = (mode: 'new' | 'rename') => { setName(mode === 'rename' ? open!.name : ''); setError(undefined); setNaming(mode); };
  const saveName = (e: FormEvent) => {
    e.preventDefault();
    const value = name.trim();
    if (!value) return setError('Give the list a name.');
    if (lists.some((l) => l.name.toLowerCase() === value.toLowerCase() && !(naming === 'rename' && l.id === open?.id))) return setError('You already have a list with this name.');
    if (naming === 'new') {
      const id = `list-${Date.now()}`;
      setLists([...lists, { id, name: value, places: [] }]);
      setOpenId(id);
    } else setLists(lists.map((l) => (l.id === open!.id ? { ...l, name: value } : l)));
    setNaming(null);
  };
  const remove = (place: Place) => {
    const from = open!;
    const before = from.places;
    setPlaces(from.id, before.filter((p) => p.id !== place.id));
    toast({ title: `Removed from ${from.name}`, action: { label: 'Undo', onClick: () => setPlaces(from.id, before) } });
  };
  const reorder = (index: number, by: number) => {
    const next = [...open!.places];
    const [item] = next.splice(index, 1);
    next.splice(index + by, 0, item!);
    setPlaces(open!.id, next);
  };
  const move = () => {
    const target = lists.find((l) => l.id === destination)!;
    setLists(lists.map((l) => (l.id === open!.id ? { ...l, places: l.places.filter((p) => p.id !== moving!.id) } : l.id === target.id ? { ...l, places: [...l.places, moving!] } : l)));
    toast({ title: `Moved to ${target.name}` });
    setMoving(null);
  };
  const deleteList = () => {
    const before = lists;
    const gone = open!;
    setLists(lists.filter((l) => l.id !== gone.id));
    setOpenId(null);
    setDeleting(false);
    toast({ title: `${gone.name} deleted`, action: { label: 'Undo', onClick: () => setLists(before) } });
  };

  const actions = (place: Place, i: number) => [
    { label: 'Move to another list', icon: <FolderIcon />, onSelect: () => { setDestination(''); setMoving(place); } },
    { label: 'Move up', disabled: i === 0, onSelect: () => reorder(i, -1) },
    { label: 'Move down', disabled: i === open!.places.length - 1, onSelect: () => reorder(i, 1) },
    { label: 'Remove', icon: <TrashIcon />, destructive: true, onSelect: () => remove(place) },
  ];

  const empty = <EmptyState icon={<FolderIcon variant="outline" />} title="No lists yet" description="Group the places you are considering, one list per trip." actions={<Button onClick={() => startName('new')}>Create your first list</Button>} />;

  // Phone: lists are covers you can recognise before reading.
  const covers = lists.length ? (
    <ul className="sl-covers">
      {lists.map((l) => (
        <li key={l.id}>
          <button type="button" className="ds-focusable" onClick={() => setOpenId(l.id)}>
            <Cover places={l.places} />
            <strong>{l.name}</strong>
            <span className="sl-muted">{count(l)}</span>
          </button>
        </li>
      ))}
    </ul>
  ) : empty;

  const index = lists.length ? (
    <ul className="sl-index">
      {lists.map((l) => (
        <li key={l.id}>
          <button type="button" className="ds-focusable" aria-current={l.id === open?.id || undefined} onClick={() => setOpenId(l.id)}>
            <Cover places={l.places} />
            <span><strong>{l.name}</strong><span className="sl-muted">{count(l)}</span></span>
          </button>
        </li>
      ))}
    </ul>
  ) : empty;

  const detail = open && (
    <>
      {!compact && (
        <header className="sl-head">
          <div><h2>{open.name}</h2><p className="sl-muted">{count(open)}</p></div>
          <Button variant="secondary" size="sm" iconStart={<EditIcon />} onClick={() => startName('rename')}>Rename</Button>
          <Button variant="ghost" size="sm" iconStart={<TrashIcon />} onClick={() => setDeleting(true)}>Delete list</Button>
        </header>
      )}
      {open.places.length ? (
        <ul className="sl-places">
          {open.places.map((p, i) => (
            <li key={p.id}>
              <span className="sl-photo"><Scene place={scene(p.id)} /></span>
              <div><strong>{p.name}</strong><span className="sl-muted">{p.note}</span></div>
              <span className="sl-more">
                {compact
                  ? <ActionSheet title={p.name} actions={actions(p, i)} trigger={<Button variant="secondary" size="sm" iconOnly aria-label={`More for ${p.name}`} iconStart={<MoreIcon />} />} />
                  : <Menu align="end" groups={[actions(p, i).map(({ destructive, ...a }) => ({ ...a, variant: destructive ? ('destructive' as const) : undefined }))]} trigger={<Button variant="secondary" size="sm" iconOnly aria-label={`More for ${p.name}`} iconStart={<MoreIcon />} />} />}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon={<PinIcon variant="outline" />} title="This list is empty" description="Save a place from search, and choose this list." actions={<Button variant="secondary" onClick={() => toast({ title: 'Opens search' })}>Find places</Button>} />
      )}
    </>
  );

  return (
    <div className="sl">
      {compact ? (
        <>
          {openId && open
            ? <TopBar headingLevel={1} title={open.name} backLabel="Lists" onBack={() => setOpenId(null)} actions={<ActionSheet title={open.name} actions={[{ label: 'Rename', onSelect: () => startName('rename') }, { label: 'Delete list', destructive: true, onSelect: () => setDeleting(true) }]} trigger={<Button variant="ghost" iconOnly aria-label="List options" iconStart={<MoreIcon />} />} />} />
            : <TopBar headingLevel={1} largeTitle title="Saved" />}
          <main className="sl-scroll" tabIndex={0}>{openId && open ? detail : covers}</main>
          {!openId && <TabBar floating items={navItems} value="saved" onValueChange={(v) => v !== 'saved' && toast({ title: 'Connect this tab to your own screen', timeout: 2000 })} />}
          {!openId && lists.length > 0 && <Fab className="sl-fab" extended label="New list" icon={<PlusIcon />} onClick={() => startName('new')} />}
        </>
      ) : (
        <div className="sl-page">
          <nav className="sl-side" aria-label="Your lists">
            <header className="sl-head"><h1 className="ds-text-title">Saved</h1><Button size="sm" iconStart={<PlusIcon />} onClick={() => startName('new')}>New list</Button></header>
            {index}
          </nav>
          <main className="sl-scroll">{detail ?? <EmptyState title="Create a list to start" />}</main>
        </div>
      )}

      <Dialog size="sm" open={naming !== null} onOpenChange={(o) => !o && setNaming(null)} title={naming === 'rename' ? 'Rename list' : 'New list'}>
        <form className="sl-form" onSubmit={saveName} noValidate>
          <Input label="Name" autoFocus maxLength={50} enterKeyHint="done" value={name} error={error} onValueChange={(v) => { setName(v); setError(undefined); }} />
          <Button type="submit">{naming === 'rename' ? 'Save name' : 'Create list'}</Button>
        </form>
      </Dialog>
      <Dialog size="sm" open={moving !== null} onOpenChange={(o) => !o && setMoving(null)} title="Move to list" description={moving?.name} footer={<Button disabled={!destination} onClick={move}>Move</Button>}>
        <RadioGroup label="List" variant="card" value={destination} onValueChange={setDestination} options={lists.filter((l) => l.id !== open?.id).map((l) => ({ value: l.id, label: l.name, meta: count(l) }))} />
      </Dialog>
      <AlertDialog open={deleting} onOpenChange={setDeleting} title="Delete this list?" message="The places stay on Wayfare. Only the list is removed." actions={[{ label: 'Cancel', role: 'cancel' }, { label: 'Delete list', role: 'destructive', onSelect: deleteList }]} />
    </div>
  );
}
