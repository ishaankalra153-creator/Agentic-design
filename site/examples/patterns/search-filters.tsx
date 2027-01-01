import { useState } from 'react';
import { Button, Drawer, EmptyState, SegmentedControl, Slider, Switch } from '../../../src';
import './search-filters.css';

type Home = { id: number; title: string; type: 'home' | 'room'; price: number; bedrooms: number; beds: number; bathrooms: number; amenities: string[]; instant: boolean };
type Filters = { type: string; price: [number, number]; bedrooms: number; beds: number; bathrooms: number; amenities: string[]; instant: boolean };

const amenityList = ['Wifi', 'Kitchen', 'Washer', 'Air conditioning', 'Free parking', 'Workspace', 'Pets allowed', 'Pool', 'Self check-in'];
const MIN = 40, MAX = 400;

// Sample data. Replace with your search results.
const homes: Home[] = Array.from({ length: 48 }, (_, i) => ({
  id: i, title: `${['Alfama', 'Baixa', 'Estrela', 'Graça', 'Belém', 'Chiado'][i % 6]} ${i % 3 === 0 ? 'room' : 'apartment'} ${i + 1}`,
  type: i % 3 === 0 ? 'room' : 'home', price: MIN + ((i * 47) % 96) * 3 + (i % 5) * 9, bedrooms: 1 + (i % 4), beds: 1 + (i % 5), bathrooms: 1 + (i % 3 === 2 ? 1 : 0),
  amenities: amenityList.filter((_, a) => (i * 7 + a * 3) % 5 < 3), instant: i % 2 === 0,
}));

const none: Filters = { type: 'any', price: [MIN, MAX], bedrooms: 0, beds: 0, bathrooms: 0, amenities: [], instant: false };
const apply = (f: Filters) => homes.filter((h) =>
  (f.type === 'any' || h.type === f.type) && h.price >= f.price[0] && (f.price[1] === MAX || h.price <= f.price[1]) &&
  h.bedrooms >= f.bedrooms && h.beds >= f.beds && h.bathrooms >= f.bathrooms && (!f.instant || h.instant) &&
  f.amenities.every((a) => h.amenities.includes(a)));

/** One removable chip per active filter, so nothing narrows results invisibly. */
const chips = (f: Filters): { label: string; without: Filters }[] => [
  ...(f.type !== 'any' ? [{ label: f.type === 'home' ? 'Entire home' : 'Room', without: { ...f, type: 'any' } }] : []),
  ...(f.price[0] !== MIN || f.price[1] !== MAX ? [{ label: `€${f.price[0]} to €${f.price[1]}`, without: { ...f, price: none.price } }] : []),
  ...(['bedrooms', 'beds', 'bathrooms'] as const).filter((k) => f[k]).map((k) => ({ label: `${f[k]}+ ${k}`, without: { ...f, [k]: 0 } })),
  ...f.amenities.map((a) => ({ label: a, without: { ...f, amenities: f.amenities.filter((x) => x !== a) } })),
  ...(f.instant ? [{ label: 'Instant Book', without: { ...f, instant: false } }] : []),
];

const BINS = 30;
const histogram = Array.from({ length: BINS }, (_, b) => homes.filter((h) => Math.min(BINS - 1, Math.floor(((h.price - MIN) / (MAX - MIN)) * BINS)) === b).length);
const tallest = Math.max(...histogram);

export default function SearchFilters() {
  const [applied, setApplied] = useState(none);
  const [draft, setDraft] = useState(none);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);

  const results = apply(applied);
  const count = apply(draft).length;
  const active = chips(applied);
  const show = () => { setDraft(applied); setOpen(true); };
  const toggle = (a: string) => setDraft({ ...draft, amenities: draft.amenities.includes(a) ? draft.amenities.filter((x) => x !== a) : [...draft.amenities, a] });

  const stepper = (key: 'bedrooms' | 'beds' | 'bathrooms', label: string) => (
    <div className="sf-stepper">
      <span>{label}</span>
      <button type="button" className="ds-focusable" aria-label={`Fewer ${key}`} disabled={!draft[key]} onClick={() => setDraft({ ...draft, [key]: draft[key] - 1 })}>−</button>
      <output aria-live="polite">{draft[key] ? `${draft[key]}+` : 'Any'}</output>
      <button type="button" className="ds-focusable" aria-label={`More ${key}`} disabled={draft[key] === 8} onClick={() => setDraft({ ...draft, [key]: draft[key] + 1 })}>+</button>
    </div>
  );

  return (
    <div className="sf">
      <header className="sf-header">
        <div><h1>Homes in Lisbon</h1><p className="sf-muted">12 to 17 May · 2 guests</p></div>
        <Button variant="secondary" size="sm" onClick={show} aria-label={`Filters, ${active.length} applied`}>Filters{active.length > 0 && <span className="sf-count">{active.length}</span>}</Button>
      </header>
      {active.length > 0 && (
        <div className="sf-applied">
          {active.map((c) => <button key={c.label} type="button" className="sf-chip ds-focusable" aria-label={`Remove filter: ${c.label}`} onClick={() => setApplied(c.without)}>{c.label} <span aria-hidden="true">×</span></button>)}
        </div>
      )}
      <main className="sf-results" tabIndex={0}>
        <p aria-live="polite"><strong>{results.length} homes</strong></p>
        {results.length ? (
          <ul>
            {results.map((h) => <li key={h.id}><span className="sf-thumb" aria-hidden="true" /><div><strong>{h.title}</strong><span className="sf-muted">{h.bedrooms} {h.bedrooms === 1 ? 'bedroom' : 'bedrooms'} · {h.beds} {h.beds === 1 ? 'bed' : 'beds'}</span><span>€{h.price} a night</span></div></li>)}
          </ul>
        ) : <EmptyState title="No homes match" description="Remove a filter above, or start again." actions={<Button variant="secondary" onClick={() => setApplied(none)}>Clear all filters</Button>} />}
      </main>

      <Drawer
        side="bottom"
        title="Filters"
        open={open}
        onOpenChange={setOpen}
        footer={
          <div className="sf-foot">
            <Button variant="ghost" onClick={() => setDraft(none)} disabled={!chips(draft).length}>Clear all</Button>
            <Button disabled={!count} onClick={() => { setApplied(draft); setOpen(false); }}>{count ? `Show ${count} ${count === 1 ? 'home' : 'homes'}` : 'No exact matches'}</Button>
          </div>
        }
      >
        <div className="sf-form">
          <section aria-labelledby="sf-type">
            <h3 id="sf-type">Type of place</h3>
            <SegmentedControl fullWidth aria-label="Type of place" value={draft.type} onValueChange={(type) => setDraft({ ...draft, type })} options={[{ value: 'any', label: 'Any type' }, { value: 'home', label: 'Entire home' }, { value: 'room', label: 'Room' }]} />
          </section>
          <section aria-labelledby="sf-price">
            <h3 id="sf-price">Price a night</h3>
            <div className="sf-bars" aria-hidden="true">
              {histogram.map((n, b) => { const price = MIN + ((b + 0.5) / BINS) * (MAX - MIN); return <i key={b} data-in={(price >= draft.price[0] && price <= draft.price[1]) || undefined} style={{ height: `${(n / tallest) * 100}%` }} />; })}
            </div>
            <Slider label="Range" min={MIN} max={MAX} step={5} value={draft.price} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} onValueChange={(v) => setDraft({ ...draft, price: v as unknown as [number, number] })} />
          </section>
          <section aria-labelledby="sf-rooms">
            <h3 id="sf-rooms">Rooms and beds</h3>
            {stepper('bedrooms', 'Bedrooms')}{stepper('beds', 'Beds')}{stepper('bathrooms', 'Bathrooms')}
          </section>
          <section aria-labelledby="sf-amenities">
            <h3 id="sf-amenities">Amenities</h3>
            <div className="sf-options">
              {(more ? amenityList : amenityList.slice(0, 5)).map((a) => <button key={a} type="button" className="sf-option ds-focusable" aria-pressed={draft.amenities.includes(a)} onClick={() => toggle(a)}>{a}</button>)}
            </div>
            <Button variant="ghost" size="sm" aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Show less' : `Show ${amenityList.length - 5} more`}</Button>
          </section>
          <section aria-labelledby="sf-booking">
            <h3 id="sf-booking">Booking</h3>
            <Switch side="end" label="Instant Book" description="Book without waiting for the host to approve" checked={draft.instant} onCheckedChange={(instant) => setDraft({ ...draft, instant })} />
          </section>
        </div>
      </Drawer>
    </div>
  );
}
