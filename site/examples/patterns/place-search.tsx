import { useState } from 'react';
import { Button, DateRangePicker, Drawer, EmptyState, HeartIcon, Input, NumberField, SearchIcon, SuitcaseIcon, TabBar, UserIcon, useToast, StarIcon } from '../../../src';
import './place-search.css';

export type Place = { id: string; title: string; city: string; kind: string; rating: number; reviews: number; total: number; sleeps: number; badge?: string; tone: number };

/** `tone` paints a placeholder. Replace with your photo URLs. */
const sample: Place[] = [
  { id: 'a', title: 'Tiled studio in Alfama', city: 'Lisbon', kind: 'Apartment', rating: 4.92, reviews: 214, total: 528, sleeps: 2, badge: 'Guest favourite', tone: 0 },
  { id: 'b', title: 'Garden house near Estrela', city: 'Lisbon', kind: 'House', rating: 4.87, reviews: 96, total: 910, sleeps: 6, tone: 1 },
  { id: 'c', title: 'River-view loft, Cais do Sodré', city: 'Lisbon', kind: 'Loft', rating: 4.79, reviews: 341, total: 685, sleeps: 4, tone: 2 },
  { id: 'd', title: 'Room above a bookshop', city: 'Porto', kind: 'Private room', rating: 4.95, reviews: 58, total: 240, sleeps: 2, badge: 'Guest favourite', tone: 3 },
  { id: 'e', title: 'Family flat by Ribeira', city: 'Porto', kind: 'Apartment', rating: 4.71, reviews: 127, total: 605, sleeps: 5, tone: 0 },
];
const destinations = [{ name: 'Lisbon', hint: 'Hills, trams and river views' }, { name: 'Porto', hint: 'Port cellars and the Douro' }, { name: 'Faro', hint: 'Beaches and the old town' }];
const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const range = (a: Date, b: Date) => (a.getMonth() === b.getMonth() ? `${a.getDate()}–${day(b)}` : `${day(a)} – ${day(b)}`);

const tabs = [
  { value: 'explore', label: 'Explore', icon: <SearchIcon variant="outline" /> },
  { value: 'saved', label: 'Saved', icon: <HeartIcon variant="outline" /> },
  { value: 'trips', label: 'Trips', icon: <SuitcaseIcon variant="outline" /> },
  { value: 'profile', label: 'Profile', icon: <UserIcon variant="outline" /> },
];
const stays = (n: number) => `${n} ${n === 1 ? 'stay' : 'stays'}`;
const between = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 86400000);

export default function PlaceSearch({ places = sample }: { places?: Place[] }) {
  const { toast } = useToast();
  const [tab, setTab] = useState('explore');
  const [search, setSearch] = useState({ where: 'Lisbon', from: null as Date | null, to: null as Date | null, guests: 0 });
  const [draft, setDraft] = useState(search);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<'where' | 'when' | 'who'>('where');
  const [saved, setSaved] = useState<string[]>([]);
  const [photo, setPhoto] = useState<Record<string, number>>({});

  const dates = search.from && search.to ? range(search.from, search.to) : 'Any week';
  const nights = search.from && search.to ? between(search.from, search.to) : 0;
  const guests = search.guests ? `${search.guests} ${search.guests === 1 ? 'guest' : 'guests'}` : 'Add guests';
  const results = places.filter((p) => p.city.toLowerCase().includes(search.where.trim().toLowerCase()) && p.sleeps >= search.guests);

  const save = (p: Place) => {
    const had = saved.includes(p.id);
    setSaved(had ? saved.filter((s) => s !== p.id) : [...saved, p.id]);
    toast({ title: had ? 'Removed from saved' : 'Saved', description: p.title, timeout: 2500 });
  };

  const card = (p: Place) => (
    <li key={p.id} className="ps-card">
      <div className="ps-photos">
        <div className="ps-strip" tabIndex={0} role="group" aria-label={`Photos of ${p.title}`} onScroll={(e) => { const el = e.currentTarget; const at = Math.round(el.scrollLeft / el.clientWidth); setPhoto((now) => ((now[p.id] ?? 0) === at ? now : { ...now, [p.id]: at })); }}>
          {[0, 1, 2, 3].map((n) => <div key={n} className="ps-photo" role="img" aria-label={`Photo ${n + 1} of 4`} data-tone={(p.tone + n) % 4} />)}
        </div>
        {p.badge && <span className="ps-badge">{p.badge}</span>}
        <Button variant="secondary" iconOnly round className="ps-heart" aria-pressed={saved.includes(p.id)} aria-label={`Save ${p.title}`} iconStart={<HeartIcon variant="outline" />} onClick={() => save(p)} />
        <span className="ps-dots" aria-hidden="true">{[0, 1, 2, 3].map((n) => <i key={n} data-on={(photo[p.id] ?? 0) === n || undefined} />)}</span>
      </div>
      <div className="ps-title"><h3><a className="ds-focusable" href={`#place-${p.id}`}>{p.title}</a></h3><span><StarIcon /><span className="ps-sr">Rated </span>{p.rating.toFixed(2)} ({p.reviews})</span></div>
      <p className="ps-muted">{p.kind} in {p.city} · sleeps {p.sleeps}</p>
      {nights ? <p><strong>€{Math.round(p.total / 5) * nights}</strong> for {nights} {nights === 1 ? 'night' : 'nights'}, fees included</p> : <p><strong>€{Math.round(p.total / 5)}</strong> a night, fees included</p>}
    </li>
  );

  const section = (id: typeof step, title: string, value: string, body: React.ReactNode) => (
    <section className="ps-step" data-open={step === id || undefined}>
      <button type="button" className="ps-step-head ds-focusable" aria-expanded={step === id} onClick={() => setStep(id)}>
        {step === id ? <strong>{title}?</strong> : <><span className="ps-muted">{title}</span><span>{value}</span></>}
      </button>
      {step === id && <div className="ps-step-body">{body}</div>}
    </section>
  );

  return (
    <div className="ps">
      {tab === 'explore' && (
        <>
          <header className="ps-header">
            <h1 className="ps-sr">Search stays</h1>
            <button type="button" className="ps-pill ds-focusable" onClick={() => { setDraft(search); setStep('where'); setOpen(true); }}>
              <strong>Stays in {search.where || 'any city'}</strong>
              <span className="ps-muted">{dates} · {guests}</span>
              <span className="ps-sr">Change search</span>
            </button>
          </header>
          <main className="ps-scroll">
            <h2 aria-live="polite">{stays(results.length)}{search.where && ` in ${search.where}`}</h2>
            {results.length ? <ul className="ps-list">{results.map(card)}</ul> : (
              <EmptyState title="No stays match this search" description="Try another city or fewer guests." actions={<Button variant="secondary" onClick={() => setSearch({ ...search, where: '', guests: 0 })}>Search everywhere</Button>} />
            )}
          </main>
        </>
      )}
      {tab === 'saved' && (
        <main className="ps-scroll">
          <h1 className="ps-sr">Saved stays</h1>
          <h2>Saved</h2>
          {saved.length ? <ul className="ps-list">{places.filter((p) => saved.includes(p.id)).map(card)}</ul> : (
            <EmptyState title="Nothing saved yet" description="Press the heart on a stay to keep it here." actions={<Button variant="secondary" onClick={() => setTab('explore')}>Explore stays</Button>} />
          )}
        </main>
      )}
      {(tab === 'trips' || tab === 'profile') && (
        <main className="ps-scroll"><EmptyState title={tab === 'trips' ? 'No trips yet' : 'You’re browsing as a guest'} description={tab === 'trips' ? 'Stays you book appear here.' : 'Sign in to keep saved stays across devices.'} actions={<Button variant="secondary" onClick={() => setTab('explore')}>Explore stays</Button>} /></main>
      )}
      <TabBar items={tabs.map((t) => (t.value === 'saved' && saved.length ? { ...t, badge: saved.length } : t))} value={tab} onValueChange={setTab} />

      <Drawer
        side="bottom"
        title="Search stays"
        open={open}
        onOpenChange={setOpen}
        footer={
          <div className="ps-foot">
            <Button variant="ghost" onClick={() => { setDraft({ where: '', from: null, to: null, guests: 0 }); setStep('where'); }}>Clear all</Button>
            <Button onClick={() => { setSearch(draft); setOpen(false); }}>Search</Button>
          </div>
        }
      >
        <div className="ps-steps">
          {section('where', 'Where', draft.where || 'Anywhere', (
            <>
              <Input label="City" type="search" enterKeyHint="next" autoComplete="off" placeholder="Search destinations" value={draft.where} onValueChange={(where) => setDraft({ ...draft, where })} />
              <ul className="ps-suggest">
                {destinations.map((d) => (
                  <li key={d.name}><button type="button" className="ds-focusable" onClick={() => { setDraft({ ...draft, where: d.name }); setStep('when'); }}><strong>{d.name}</strong><span className="ps-muted">{d.hint}</span></button></li>
                ))}
              </ul>
            </>
          ))}
          {section('when', 'When', draft.from && draft.to ? range(draft.from, draft.to) : 'Add dates', (
            <>
              <DateRangePicker label="Dates" presets={[]} min={new Date()} value={draft.from && draft.to ? { start: draft.from, end: draft.to } : null} onValueChange={({ start, end }) => setDraft({ ...draft, from: start, to: end > start ? end : new Date(start.getTime() + 86400000) })} />
              <Button variant="secondary" onClick={() => setStep('who')}>Next</Button>
            </>
          ))}
          {section('who', 'Who', draft.guests ? `${draft.guests} ${draft.guests === 1 ? 'guest' : 'guests'}` : 'Add guests', (
            <NumberField layout="row" label="Guests" min={0} max={16} value={draft.guests} formatValue={(n) => (n ? String(n) : 'Any')} onValueChange={(v) => setDraft({ ...draft, guests: v ?? 0 })} />
          ))}
        </div>
      </Drawer>
    </div>
  );
}
