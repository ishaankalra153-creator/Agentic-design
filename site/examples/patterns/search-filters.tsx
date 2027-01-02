import { useState } from 'react';
import { Badge, Button, Drawer, EmptyState, FilterChip, FilterChipGroup, FilterIcon, HomeIcon, NumberField, RadioGroup, Slider, Switch } from '../../../src';
import { Scene, type Place } from './shared/scenes';
import './search-filters.css';

type Home = { id: number; title: string; type: 'home' | 'room'; price: number; bedrooms: number; beds: number; bathrooms: number; amenities: string[]; instant: boolean };
type Filters = { type: string; price: [number, number]; bedrooms: number; beds: number; bathrooms: number; amenities: string[]; instant: boolean };

const amenityList = ['Wifi', 'Kitchen', 'Washer', 'Air conditioning', 'Free parking', 'Workspace', 'Pets allowed', 'Pool', 'Self check-in'];
const MIN = 40, MAX = 400;
const scenes: Place[] = ['city', 'loft', 'coast', 'vineyard', 'lake', 'barn', 'surf', 'cabin'];
const quick = ['Wifi', 'Kitchen', 'Free parking', 'Pool'];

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
  ...(f.price[0] !== MIN || f.price[1] !== MAX ? [{ label: `€${f.price[0]}–€${f.price[1]}`, without: { ...f, price: none.price } }] : []),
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

  const counter = (key: 'bedrooms' | 'beds' | 'bathrooms', label: string) => (
    <NumberField layout="row" label={label} min={0} max={8} value={draft[key]} formatValue={(n) => (n ? `${n}+` : 'Any')} onValueChange={(v) => setDraft({ ...draft, [key]: v ?? 0 })} />
  );

  return (
    <div className="sf">
      <header className="sf-header">
        <div><h1>Stays in Lisbon</h1><p className="sf-muted">12–17 May · 2 guests</p></div>
        <Button variant="secondary" size="sm" iconStart={<FilterIcon />} onClick={show} aria-label={`Filters, ${active.length} applied`}>Filters{active.length > 0 && <span className="sf-count">{active.length}</span>}</Button>
      </header>
      <div className="sf-quick">
        <FilterChipGroup overflow="scroll" aria-label="Quick filters">
          <FilterChip label="Instant Book" selected={applied.instant} onSelectedChange={(instant) => setApplied({ ...applied, instant })} />
          {quick.map((a) => <FilterChip key={a} label={a} selected={applied.amenities.includes(a)} onSelectedChange={(on) => setApplied({ ...applied, amenities: on ? [...applied.amenities, a] : applied.amenities.filter((x) => x !== a) })} />)}
        </FilterChipGroup>
      </div>
      <main className="sf-results" tabIndex={0}>
        <p className="sf-summary" aria-live="polite"><strong>{results.length} {results.length === 1 ? 'stay' : 'stays'}</strong>{active.length > 0 && <Button variant="ghost" size="sm" onClick={() => setApplied(none)}>Clear filters</Button>}</p>
        {active.length > 0 && (
          <FilterChipGroup aria-label="Applied filters" className="sf-applied">
            {active.map((c) => <FilterChip key={c.label} size="sm" label={c.label} onRemove={() => setApplied(c.without)} />)}
          </FilterChipGroup>
        )}
        {results.length ? (
          <ul>
            {results.map((h) => (
              <li key={h.id}>
                <div className="sf-thumb"><Scene place={scenes[h.id % scenes.length]!} view={h.type === 'room' ? 'bedroom' : 'outside'} />{h.instant && <Badge size="sm" className="sf-flag">Instant Book</Badge>}</div>
                <div className="sf-info">
                  <strong>{h.title}</strong>
                  <span className="sf-muted">{h.type === 'room' ? 'Private room' : 'Entire home'} · {h.bedrooms} {h.bedrooms === 1 ? 'bedroom' : 'bedrooms'} · {h.beds} {h.beds === 1 ? 'bed' : 'beds'}</span>
                  <span><strong>€{h.price}</strong> <span className="sf-muted">a night</span></span>
                </div>
              </li>
            ))}
          </ul>
        ) : <EmptyState icon={<HomeIcon variant="outline" />} title="No stays match" description="Remove a filter above, or start again." actions={<Button variant="secondary" onClick={() => setApplied(none)}>Clear all filters</Button>} />}
      </main>

      <Drawer
        side="bottom"
        title="Filters"
        open={open}
        onOpenChange={setOpen}
        footer={
          <div className="sf-foot">
            <Button variant="ghost" onClick={() => setDraft(none)} disabled={!chips(draft).length}>Clear all</Button>
            <Button disabled={!count} onClick={() => { setApplied(draft); setOpen(false); }}>{count ? `Show ${count} ${count === 1 ? 'stay' : 'stays'}` : 'No matching stays'}</Button>
          </div>
        }
      >
        <div className="sf-form">
          <section aria-labelledby="sf-type">
            <h3 id="sf-type">Type of place</h3>
            <RadioGroup variant="card" label="Type of place" value={draft.type} onValueChange={(type) => setDraft({ ...draft, type })} options={[{ value: 'any', label: 'Any type', description: 'Homes and private rooms' }, { value: 'home', label: 'Entire home', description: 'A place to yourself' }, { value: 'room', label: 'Room', description: 'Your own room in a shared home' }]} />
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
            {counter('bedrooms', 'Bedrooms')}{counter('beds', 'Beds')}{counter('bathrooms', 'Bathrooms')}
          </section>
          <section aria-labelledby="sf-amenities">
            <h3 id="sf-amenities">Amenities</h3>
            <FilterChipGroup aria-label="Amenities">
              {(more ? amenityList : amenityList.slice(0, 5)).map((a) => <FilterChip key={a} label={a} selected={draft.amenities.includes(a)} onSelectedChange={(on) => setDraft({ ...draft, amenities: on ? [...draft.amenities, a] : draft.amenities.filter((x) => x !== a) })} />)}
            </FilterChipGroup>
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
