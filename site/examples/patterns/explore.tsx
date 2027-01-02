/**
 * Search and discovery.
 * Desktop: header search with suggestions under it, category filters, a card grid.
 * Phone: search takes over the screen, categories scroll, one card per row, tab bar.
 */
import { useEffect, useState } from 'react';
import { Badge, Button, CabinIcon, CityIcon, ClockIcon, EmptyState, GridIcon, HeartIcon, ListGroup, ListRow, MapIcon, PinIcon, SearchBar, SearchIcon, Skeleton, StarIcon, SuitcaseIcon, SunIcon, TabBar, Tabs, UserIcon, useCompact, useToast } from '../../../src';
import { Scene, type Place } from './shared/scenes';
import './explore.css';

type Stay = { id: string; title: string; place: string; category: string; price: number; rating: number; scene: Place };

const stays: Stay[] = [
  { id: 'a', title: 'Whitewashed house above the bay', place: 'Sagres, Portugal', category: 'beach', price: 142, rating: 4.94, scene: 'coast' },
  { id: 'b', title: 'Cedar cabin with a wood stove', place: 'Gerês, Portugal', category: 'cabins', price: 96, rating: 4.88, scene: 'cabin' },
  { id: 'c', title: 'Top-floor flat by the cathedral', place: 'Porto, Portugal', category: 'city', price: 118, rating: 4.81, scene: 'city' },
  { id: 'd', title: 'Vineyard cottage with a terrace', place: 'Douro Valley, Portugal', category: 'countryside', price: 131, rating: 4.97, scene: 'vineyard' },
  { id: 'e', title: 'Surf studio two minutes from sand', place: 'Ericeira, Portugal', category: 'beach', price: 84, rating: 4.76, scene: 'surf' },
  { id: 'f', title: 'Tiled loft on a quiet street', place: 'Lisbon, Portugal', category: 'city', price: 127, rating: 4.9, scene: 'loft' },
  { id: 'g', title: 'Stone barn under the oaks', place: 'Évora, Portugal', category: 'countryside', price: 109, rating: 4.85, scene: 'barn' },
  { id: 'h', title: 'Lakeside cabin with canoes', place: 'Castelo de Bode, Portugal', category: 'cabins', price: 152, rating: 4.92, scene: 'lake' },
];
const categories = [
  { value: 'all', label: 'All stays', icon: <GridIcon variant="outline" /> },
  { value: 'beach', label: 'Beach', icon: <SunIcon variant="outline" /> },
  { value: 'cabins', label: 'Cabins', icon: <CabinIcon variant="outline" /> },
  { value: 'city', label: 'City', icon: <CityIcon variant="outline" /> },
  { value: 'countryside', label: 'Countryside', icon: <MapIcon variant="outline" /> },
];
const places = [...new Set(stays.map((s) => s.place))];
const tabs = [
  { value: 'explore', label: 'Explore', icon: <SearchIcon variant="outline" />, activeIcon: <SearchIcon /> },
  { value: 'saved', label: 'Saved', icon: <HeartIcon variant="outline" />, activeIcon: <HeartIcon /> },
  { value: 'trips', label: 'Trips', icon: <SuitcaseIcon variant="outline" />, activeIcon: <SuitcaseIcon /> },
  { value: 'profile', label: 'Profile', icon: <UserIcon variant="outline" />, activeIcon: <UserIcon /> },
];

const count = (n: number) => `${n} ${n === 1 ? 'stay' : 'stays'}`;
/** Matches the start of any word in the town name, so "po" finds Porto and not every place in Portugal. */
const matches = (place: string, needle: string) => {
  const town = place.split(',')[0]!.toLowerCase();
  return place.toLowerCase() === needle || town.startsWith(needle) || town.split(' ').some((w) => w.startsWith(needle));
};

type Props = { onOpenStay?: (stay: Stay) => void; onOpenTrips?: () => void };

export default function Explore({ onOpenStay, onOpenTrips }: Props) {
  const compact = useCompact();
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [recent, setRecent] = useState(['Sagres, Portugal', 'Porto, Portugal']);
  const [where, setWhere] = useState('');
  const [category, setCategory] = useState('all');
  const [saved, setSaved] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('explore');

  // Stands in for the first request: swap for your data fetching state.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timer);
  }, []);

  const results = stays.filter((s) => (category === 'all' || s.category === category) && (!where || s.place === where));
  const shown = tab === 'saved' ? stays.filter((s) => saved.includes(s.id)) : results;
  const needle = query.trim().toLowerCase();
  const suggestions = needle ? places.filter((p) => matches(p, needle)) : places.slice(0, 4);

  const choose = (place: string) => {
    setWhere(place);
    setQuery(place);
    setRecent([place, ...recent.filter((r) => r !== place)].slice(0, 3));
    setSearching(false);
  };
  const clear = () => { setWhere(''); setQuery(''); setCategory('all'); };
  const save = (s: Stay) => {
    const had = saved.includes(s.id);
    setSaved(had ? saved.filter((i) => i !== s.id) : [...saved, s.id]);
    toast({ title: had ? 'Removed from saved' : 'Saved', description: s.title, timeout: 2500 });
  };

  const trips = () => (onOpenTrips ? onOpenTrips() : setTab('trips'));
  const heading = tab === 'saved' ? 'Saved stays' : tab === 'trips' ? 'Trips' : tab === 'profile' ? 'Profile' : loading ? 'Finding stays' : `${count(shown.length)}${where ? ` in ${where.split(',')[0]}` : ''}`;

  const results_ = () => (
    <>
      <h1 aria-live="polite">{heading}</h1>
      {tab === 'trips' || tab === 'profile' ? (
        <EmptyState icon={tab === 'trips' ? <SuitcaseIcon variant="outline" /> : <UserIcon variant="outline" />} title={tab === 'trips' ? 'No trips yet' : 'You’re browsing as a guest'} description={tab === 'trips' ? 'Stays you book appear here.' : 'Sign in to keep saved stays across devices.'} actions={<Button variant="secondary" onClick={() => { setTab('explore'); clear(); }}>Explore stays</Button>} />
      ) : loading && tab === 'explore' ? (
        <ul className="ex-grid" aria-busy="true">
          {[0, 1, 2, 3].map((n) => <li key={n}><div className="ex-photo"><Skeleton shape="block" height="100%" /></div><Skeleton lines={2} /></li>)}
        </ul>
      ) : shown.length ? (
        <ul className="ex-grid">
          {shown.map((s) => (
            <li key={s.id}>
              <article className="ex-card">
                <div className="ex-photo"><Scene place={s.scene} /></div>
                <div className="ex-title">
                  <h2><a href={`#stay-${s.id}`} onClick={(e) => { if (onOpenStay) { e.preventDefault(); onOpenStay(s); } }}>{s.title}</a></h2>
                  <span><StarIcon />{s.rating.toFixed(2)}</span>
                </div>
                <p className="ex-muted">{s.place}</p>
                <p className="ex-price"><strong>€{s.price}</strong> <span className="ex-muted">a night</span></p>
              </article>
              {s.rating >= 4.9 && <Badge className="ex-badge">Guest favourite</Badge>}
              <Button variant="secondary" size="sm" iconOnly round className="ex-heart" aria-pressed={saved.includes(s.id)} aria-label={`Save ${s.title}`} iconStart={saved.includes(s.id) ? <HeartIcon /> : <HeartIcon variant="outline" />} onClick={() => save(s)} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={tab === 'saved' ? <HeartIcon variant="outline" /> : <SearchIcon variant="outline" />}
          title={tab === 'saved' ? 'Nothing saved yet' : 'No stays match'}
          description={tab === 'saved' ? 'Press the heart on a stay to keep it here.' : 'Try another category, or search everywhere.'}
          actions={<Button variant="secondary" onClick={() => { setTab('explore'); clear(); }}>{tab === 'saved' ? 'Browse stays' : 'Clear search'}</Button>}
        />
      )}
    </>
  );

  return (
    <div className="ex" onKeyDown={(e) => e.key === 'Escape' && setSearching(false)}>
      <header className="ex-header">
        {!compact && <button type="button" className="ex-brand ds-focusable" onClick={() => { setTab('explore'); clear(); }}>Wayfare</button>}
        <div className="ex-search" onFocus={() => setSearching(true)} onBlur={(e) => { if (!compact && !e.currentTarget.contains(e.relatedTarget)) setSearching(false); }}>
          <SearchBar
            size="lg"
            label="Where to?"
            placeholder="Where to?"
            value={query}
            onValueChange={(v) => { setQuery(v); if (!v) setWhere(''); setSearching(true); }}
            onSearch={() => { if (suggestions[0]) return choose(suggestions[0]); setWhere(query.trim()); setSearching(false); }}
            onCancel={() => { setSearching(false); setQuery(where); }}
          />
          {searching && (
            <div className="ex-suggest">
              {!needle && recent.length > 0 && (
                <ListGroup header={<span className="ex-group-head">Recent searches<Button variant="ghost" size="sm" onClick={() => setRecent([])}>Clear</Button></span>}>
                  {recent.map((p) => <ListRow key={p} leading={<ClockIcon />} title={p} onPress={() => choose(p)} />)}
                </ListGroup>
              )}
              <ListGroup header={needle ? 'Places' : 'Popular right now'}>
                {suggestions.map((p) => <ListRow key={p} leading={<PinIcon />} title={p} subtitle={count(stays.filter((s) => s.place === p).length)} onPress={() => choose(p)} />)}
              </ListGroup>
              {suggestions.length === 0 && <p className="ex-muted">No places match “{query}”.</p>}
            </div>
          )}
        </div>
        {!compact && (
          <nav className="ex-nav" aria-label="Main">
            <Button variant="ghost" size="sm" aria-pressed={tab === 'saved'} iconStart={<HeartIcon />} onClick={() => setTab(tab === 'saved' ? 'explore' : 'saved')}>Saved{saved.length > 0 && ` (${saved.length})`}</Button>
            <Button variant="ghost" size="sm" iconStart={<SuitcaseIcon />} onClick={trips}>Trips</Button>
          </nav>
        )}
      </header>

      <main className="ex-main" inert={searching && compact}>
        {tab === 'explore' ? (
          <Tabs
            stacked
            className="ex-cats"
            aria-label="Category"
            value={category}
            onValueChange={setCategory}
            items={categories.map((c) => ({ ...c, content: c.value === category ? results_() : null }))}
          />
        ) : results_()}
      </main>
      {compact && <TabBar floating items={tabs.map((t) => (t.value === 'saved' && saved.length ? { ...t, badge: saved.length } : t))} value={tab} onValueChange={(v) => { setSearching(false); if (v === 'trips') trips(); else setTab(v); }} />}
    </div>
  );
}
