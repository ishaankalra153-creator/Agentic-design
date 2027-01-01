import { useState } from 'react';
import { Button, DatePicker, Drawer, EmptyState, Input, TabBar, useToast } from '../../../src';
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

const icon = (d: string) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const tabs = [
  { value: 'explore', label: 'Explore', icon: icon('M10.5 17a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM15.5 15.5L20 20') },
  { value: 'saved', label: 'Wishlists', icon: icon('M12 20s-7-4.3-7-9.5A3.8 3.8 0 0112 8a3.8 3.8 0 017 2.5C19 15.7 12 20 12 20z') },
  { value: 'trips', label: 'Trips', icon: icon('M5 8h14v11H5zM9 8V5h6v3') },
  { value: 'profile', label: 'Profile', icon: icon('M12 12a4 4 0 100-8 4 4 0 000 8zM5 20c1-3.5 3.8-5 7-5s6 1.5 7 5') },
];

export default function PlaceSearch({ places = sample }: { places?: Place[] }) {
  const { toast } = useToast();
  const [tab, setTab] = useState('explore');
  const [search, setSearch] = useState({ where: 'Lisbon', from: null as Date | null, to: null as Date | null, guests: 0 });
  const [draft, setDraft] = useState(search);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<'where' | 'when' | 'who'>('where');
  const [saved, setSaved] = useState<string[]>([]);
  const [photo, setPhoto] = useState<Record<string, number>>({});

  const dates = search.from && search.to ? `${day(search.from)} to ${day(search.to)}` : 'Any week';
  const guests = search.guests ? `${search.guests} ${search.guests === 1 ? 'guest' : 'guests'}` : 'Add guests';
  const results = places.filter((p) => p.city.toLowerCase().includes(search.where.trim().toLowerCase()) && p.sleeps >= search.guests);

  const save = (p: Place) => {
    const had = saved.includes(p.id);
    setSaved(had ? saved.filter((s) => s !== p.id) : [...saved, p.id]);
    toast({ title: had ? 'Removed from wishlist' : `Saved to ${p.city}`, timeout: 2500 });
  };

  const card = (p: Place) => (
    <li key={p.id} className="ps-card">
      <div className="ps-photos">
        <div className="ps-strip" tabIndex={0} role="group" aria-label={`Photos of ${p.title}`} onScroll={(e) => { const el = e.currentTarget; setPhoto({ ...photo, [p.id]: Math.round(el.scrollLeft / el.clientWidth) }); }}>
          {[0, 1, 2, 3].map((n) => <div key={n} className="ps-photo" role="img" aria-label={`Photo ${n + 1} of 4`} data-tone={(p.tone + n) % 4} />)}
        </div>
        {p.badge && <span className="ps-badge">{p.badge}</span>}
        <button type="button" className="ps-heart ds-focusable" aria-pressed={saved.includes(p.id)} aria-label={`Save ${p.title}`} onClick={() => save(p)}>♥</button>
        <span className="ps-dots" aria-hidden="true">{[0, 1, 2, 3].map((n) => <i key={n} data-on={(photo[p.id] ?? 0) === n || undefined} />)}</span>
      </div>
      <div className="ps-title"><h3><a className="ds-focusable" href={`#place-${p.id}`}>{p.title}</a></h3><span><span aria-hidden="true">★ </span><span className="ps-sr">Rated </span>{p.rating.toFixed(2)} ({p.reviews})</span></div>
      <p className="ps-muted">{p.kind} in {p.city} · sleeps {p.sleeps}</p>
      <p><strong>€{p.total}</strong> for 5 nights, fees included</p>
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
            <h1 className="ps-sr">Search homes</h1>
            <button type="button" className="ps-pill ds-focusable" onClick={() => { setDraft(search); setStep('where'); setOpen(true); }}>
              <strong>Homes in {search.where || 'any city'}</strong>
              <span className="ps-muted">{dates} · {guests}</span>
              <span className="ps-sr">Change search</span>
            </button>
          </header>
          <main className="ps-scroll">
            <h2 aria-live="polite">{results.length} {results.length === 1 ? 'home' : 'homes'}{search.where && ` in ${search.where}`}</h2>
            {results.length ? <ul className="ps-list">{results.map(card)}</ul> : (
              <EmptyState title="No homes match this search" description="Try another city or fewer guests." actions={<Button variant="secondary" onClick={() => setSearch({ ...search, where: '', guests: 0 })}>Search everywhere</Button>} />
            )}
          </main>
        </>
      )}
      {tab === 'saved' && (
        <main className="ps-scroll">
          <h1 className="ps-sr">Saved homes</h1>
          <h2>Wishlists</h2>
          {saved.length ? <ul className="ps-list">{places.filter((p) => saved.includes(p.id)).map(card)}</ul> : (
            <EmptyState title="No saved homes yet" description="Tap the heart on a home to keep it here." actions={<Button onClick={() => setTab('explore')}>Start exploring</Button>} />
          )}
        </main>
      )}
      {(tab === 'trips' || tab === 'profile') && (
        <main className="ps-scroll"><EmptyState title={tab === 'trips' ? 'No trips booked' : 'Your profile'} description="Connect this tab to your own screen." /></main>
      )}
      <TabBar items={tabs.map((t) => (t.value === 'saved' && saved.length ? { ...t, badge: saved.length } : t))} value={tab} onValueChange={setTab} />

      <Drawer
        side="bottom"
        title="Search homes"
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
          {section('when', 'When', draft.from && draft.to ? `${day(draft.from)} to ${day(draft.to)}` : 'Add dates', (
            <>
              <DatePicker label="Check in" value={draft.from} min={new Date()} onValueChange={(from) => setDraft({ ...draft, from, to: draft.to && draft.to > from ? draft.to : null })} />
              <DatePicker label="Check out" value={draft.to} min={draft.from ? new Date(draft.from.getTime() + 86400000) : new Date()} onValueChange={(to) => setDraft({ ...draft, to })} />
              <Button variant="secondary" onClick={() => setStep('who')}>Next</Button>
            </>
          ))}
          {section('who', 'Who', draft.guests ? `${draft.guests} guests` : 'Add guests', (
            <div className="ps-stepper">
              <span>Guests</span>
              <button type="button" className="ds-focusable" aria-label="Fewer guests" disabled={draft.guests === 0} onClick={() => setDraft({ ...draft, guests: draft.guests - 1 })}>−</button>
              <output aria-live="polite">{draft.guests}</output>
              <button type="button" className="ds-focusable" aria-label="More guests" disabled={draft.guests === 16} onClick={() => setDraft({ ...draft, guests: draft.guests + 1 })}>+</button>
            </div>
          ))}
        </div>
      </Drawer>
    </div>
  );
}
