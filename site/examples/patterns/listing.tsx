/**
 * Detail page.
 * Desktop: photo mosaic, content column, booking card that stays in view.
 * Phone: swipeable photos under a top bar, one column, price bar that opens a sheet.
 */
import { useState } from 'react';
import { Accordion, ActionSheet, Alert, Avatar, BackIcon, BottomSheet, Button, Card, CheckIcon, DateRangePicker, Dialog, HeartIcon, LinkIcon, ListGroup, ListRow, Menu, NumberField, ShareIcon, StarIcon, TopBar, useCompact, useToast } from '../../../src';
import { Scene, type Place, type View } from './shared/scenes';
import './listing.css';

const amenities = {
  Essentials: ['Fast wifi, 240 Mbps', 'Washing machine', 'Heating', 'Iron and hairdryer'],
  Kitchen: ['Oven and hob', 'Fridge', 'Coffee maker', 'Dishwasher'],
  Outside: ['Private terrace', 'Free parking on the street', 'Outdoor dining table'],
};
const reviews = [
  { name: 'Hana Kim', from: 'Seoul, South Korea', when: 'December 2026', stayed: '5 nights', stars: 5, text: 'Exactly as described. We ate every dinner on the terrace and watched the river change colour. Inês left a bottle from the family vineyard.' },
  { name: 'Luis Ferreira', from: 'Braga, Portugal', when: 'November 2026', stayed: '2 nights', stars: 5, text: 'Spotless, quiet and easy to find. The lockbox worked first time and the host answered within minutes.' },
  { name: 'Amara Okafor', from: 'Manchester, UK', when: 'October 2026', stayed: '3 nights', stars: 5, text: 'Harvest week was magical. The road up is narrow, so take it slowly at night, but the view is worth it.' },
  { name: 'Jonas Weber', from: 'Hamburg, Germany', when: 'September 2026', stayed: '4 nights', stars: 4, text: 'Lovely house and a very good kitchen. Wifi dropped once in the bedroom, otherwise faultless.' },
];
const scores = [['Cleanliness', 5.0], ['Accuracy', 4.9], ['Location', 4.9], ['Value', 4.8]] as const;
const views: [View, string][] = [['outside', 'The house from the road'], ['living', 'Living room'], ['terrace', 'Terrace'], ['bedroom', 'Main bedroom'], ['kitchen', 'Kitchen']];
const about = 'A restored vineyard cottage on the slope above Pinhão, with two bedrooms, a stone-floored kitchen and a terrace that looks straight down the river. Mornings are quiet; the village bakery is a ten minute walk. The road up is narrow but paved, and there is parking beside the gate. We leave a bottle from the family vineyard for every arrival.';
const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const range = (a: Date, b: Date) => (a.getMonth() === b.getMonth() ? `${a.getDate()}–${day(b)}` : `${day(a)} – ${day(b)}`);
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const CLEANING = 45, TAX = 2;

export type Stay = { title: string; short: string; place: string; price: number; rating: number; scene?: Place };
export type Trip = { from: Date; to: Date; guests: number };
const vineyard: Stay = { title: 'Vineyard cottage with a terrace', short: 'Vineyard cottage', place: 'Pinhão, Douro Valley', price: 131, rating: 4.97, scene: 'vineyard' };

export default function Listing({ stay = vineyard, onBack, onReserve }: { stay?: Stay; onBack?: () => void; onReserve?: (trip: Trip) => void }) {
  const compact = useCompact();
  const { toast } = useToast();
  const today = new Date();
  const [dates, setDates] = useState<{ start: Date; end: Date } | null>({ start: addDays(today, 21), end: addDays(today, 26) });
  const [guests, setGuests] = useState<number | null>(2);
  const [saved, setSaved] = useState(false);
  const [more, setMore] = useState<'about' | 'amenities' | null>(null);
  const [booking, setBooking] = useState(false);

  const nights = dates ? Math.round((dates.end.getTime() - dates.start.getTime()) / 86400000) : 0;
  const total = nights ? nights * (stay.price + TAX) + CLEANING : 0;
  const problem = nights === 0 ? 'Choose a check-in and a check-out day.' : nights < 2 ? 'This stay needs at least 2 nights.' : undefined;
  const description = stay.title === vineyard.title ? about : `A hand-picked place in ${stay.place}, with self check-in and free cancellation up to 5 days before you arrive.`;
  const reserve = () => {
    if (!dates) return;
    setBooking(false);
    if (onReserve) onReserve({ from: dates.start, to: dates.end, guests: guests ?? 1 });
    else toast({ title: 'Opening checkout', timeout: 2000 });
  };

  const save = () => { setSaved(!saved); toast({ title: saved ? 'Removed from saved' : 'Saved', timeout: 2500 }); };
  const share = [
    { label: 'Copy link', icon: <LinkIcon />, onSelect: () => { void navigator.clipboard?.writeText(location.href); toast({ title: 'Link copied', timeout: 2000 }); } },
    { label: 'Share by email', icon: <ShareIcon />, onSelect: () => { location.href = `mailto:?body=${encodeURIComponent(location.href)}`; } },
  ];

  const form = (
    <div className="ld-form">
      <div className="ld-fields">
        <DateRangePicker label="Dates" presets={[]} value={dates} min={today} onValueChange={setDates} />
        <NumberField layout="row" label="Guests" value={guests} min={1} max={4} onValueChange={setGuests} description="Sleeps 4" />
      </div>
      {problem && <Alert variant="warning" title={problem} />}
      <Button fullWidth size="lg" disabled={!!problem || !guests} onClick={reserve}>Reserve</Button>
      {dates && !problem && <p className="ld-muted ld-center">Free cancellation until {day(addDays(dates.start, -5))}. You won’t be charged yet.</p>}
      {nights > 0 && (
        <dl className="ld-price">
          <div><dt>€{stay.price} × {nights} {nights === 1 ? 'night' : 'nights'}</dt><dd>€{nights * stay.price}</dd></div>
          <div><dt>Cleaning fee</dt><dd>€{CLEANING}</dd></div>
          <div><dt>City tax</dt><dd>€{nights * TAX}</dd></div>
          <div className="ld-total"><dt>Total</dt><dd>€{total}</dd></div>
        </dl>
      )}
    </div>
  );

  const photos = views.map(([view, label]) => <div key={view} className="ld-photo"><Scene place={stay.scene ?? 'vineyard'} view={view} label={label} /></div>);

  return (
    <div className="ld">
      {compact && (
        <TopBar
          title={stay.short}
          leading={<Button variant="ghost" iconOnly aria-label="Back to results" iconStart={<BackIcon />} onClick={onBack} />}
          actions={
            <>
              <ActionSheet title="Share this home" actions={share} trigger={<Button variant="ghost" iconOnly aria-label="Share" iconStart={<ShareIcon />} />} />
              <Button variant="ghost" iconOnly aria-label="Save" aria-pressed={saved} className="ld-save" iconStart={<HeartIcon variant="outline" />} onClick={save} />
            </>
          }
        />
      )}
      <main className="ld-scroll" tabIndex={0}>
        <div className="ld-page">
          {!compact && (
            <header className="ld-head">
              <h1>{stay.title}</h1>
              <div>
                <Menu align="end" groups={[share]} trigger={<Button variant="ghost" size="sm" iconStart={<ShareIcon />}>Share</Button>} />
                <Button variant="ghost" size="sm" aria-pressed={saved} className="ld-save" iconStart={<HeartIcon variant="outline" />} onClick={save}>{saved ? 'Saved' : 'Save'}</Button>
              </div>
            </header>
          )}
          <div className="ld-photos" tabIndex={compact ? 0 : undefined} role="group" aria-label="Photos">{photos}</div>
          <div className="ld-columns">
            <div className="ld-content">
              <section>
                {compact && <h1>{stay.title}</h1>}
                <p>Entire home in {stay.place}</p>
                <p className="ld-muted">4 guests · 2 bedrooms · 3 beds · 1 bathroom</p>
                <p className="ld-rating"><StarIcon />{stay.rating.toFixed(2)} · <a href="#reviews">128 reviews</a></p>
              </section>
              <section>
                <ListGroup>
                  <ListRow leading={<Avatar name="Inês Duarte" tinted />} title="Hosted by Inês" subtitle="Superhost · 6 years hosting" />
                  <ListRow leading={<CheckIcon />} title="Self check-in" subtitle="Lockbox by the front door" />
                  <ListRow leading={<CheckIcon />} title="Free cancellation" subtitle="Until 5 days before you arrive" />
                </ListGroup>
              </section>
              <section>
                <h2>About this place</h2>
                <p className="ld-clamp">{description}</p>
                <Button variant="secondary" size="sm" onClick={() => setMore('about')}>Read more</Button>
              </section>
              <section>
                <h2>What this place offers</h2>
                <ul className="ld-amenities">{Object.values(amenities).flat().slice(0, 6).map((a) => <li key={a}><CheckIcon />{a}</li>)}</ul>
                <Button variant="secondary" size="sm" onClick={() => setMore('amenities')}>Show all {Object.values(amenities).flat().length} amenities</Button>
              </section>
              <section id="reviews" aria-labelledby="ld-reviews-title">
                <div className="ld-score">
                  <p className="ld-score-value"><StarIcon />{stay.rating.toFixed(2)}</p>
                  <div><h2 id="ld-reviews-title">128 reviews</h2><p className="ld-muted">Top 5% of homes in the Douro Valley</p></div>
                </div>
                <dl className="ld-scores">
                  {scores.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value.toFixed(1)}</dd></div>)}
                </dl>
                <ul className="ld-reviews">
                  {reviews.map((r) => (
                    <li key={r.name}>
                      <div className="ld-who"><Avatar name={r.name} tinted /><div><strong>{r.name}</strong><span className="ld-muted">{r.from}</span></div></div>
                      <p className="ld-review-meta">
                        <span className="ld-stars" role="img" aria-label={`${r.stars} out of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <StarIcon key={n} data-off={n > r.stars || undefined} />)}</span>
                        <span className="ld-muted">{r.when} · {r.stayed}</span>
                      </p>
                      <p>{r.text}</p>
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" size="sm" onClick={() => toast({ title: 'Opening all 128 reviews', timeout: 2000 })}>Show all 128 reviews</Button>
              </section>
              <section>
                <h2>Things to know</h2>
                <Accordion items={[
                  { value: 'rules', title: 'House rules', content: 'Check in after 15:00, check out by 11:00. No parties. No smoking indoors.' },
                  { value: 'safety', title: 'Safety', content: 'Smoke alarm and first aid kit. The terrace has a low wall; watch young children.' },
                  { value: 'cancel', title: 'Cancellation', content: 'Full refund until 5 days before check in. After that, the first night is not refunded.' },
                ]} />
              </section>
            </div>
            {!compact && <aside aria-label="Book"><Card variant="raised" className="ld-book">
              <header className="ld-book-head">
                <p><strong className="ld-big">€{nights ? total : stay.price}</strong> <span className="ld-muted">{nights ? `for ${nights} ${nights === 1 ? 'night' : 'nights'}` : 'a night'}</span></p>
                <p className="ld-rating"><StarIcon />{stay.rating.toFixed(2)}</p>
              </header>
              {form}
            </Card></aside>}
          </div>
        </div>
      </main>
      {compact && (
        <footer className="ld-bar">
          <div><strong>{nights ? `€${total} total` : `€${stay.price} a night`}</strong><span className="ld-muted">{dates ? range(dates.start, dates.end) : 'Add dates'}</span></div>
          <BottomSheet title="Your stay" open={booking} onOpenChange={setBooking} trigger={<Button size="lg">Check dates</Button>}>{form}</BottomSheet>
        </footer>
      )}
      <Dialog open={more !== null} onOpenChange={(o) => !o && setMore(null)} title={more === 'amenities' ? 'What this place offers' : 'About this place'}>
        {more === 'amenities'
          ? Object.entries(amenities).map(([group, items]) => <ListGroup key={group} header={group}>{items.map((a) => <ListRow key={a} title={a} />)}</ListGroup>)
          : <p>{description}</p>}
      </Dialog>
    </div>
  );
}
