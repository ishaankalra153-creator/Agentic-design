/**
 * Detail page.
 * Desktop: photo mosaic, content column, booking card that stays in view.
 * Phone: swipeable photos under a top bar, one column, price bar that opens a sheet.
 */
import { useState } from 'react';
import { Accordion, ActionSheet, Alert, Avatar, BackIcon, BottomSheet, Button, Card, CheckIcon, DatePicker, Dialog, HeartIcon, LinkIcon, ListGroup, ListRow, Menu, NumberField, ShareIcon, StarIcon, TopBar, useCompact, useToast } from '../../../src';
import './listing.css';

const amenities = {
  Essentials: ['Fast wifi, 240 Mbps', 'Washing machine', 'Heating', 'Iron and hairdryer'],
  Kitchen: ['Oven and hob', 'Fridge', 'Coffee maker', 'Dishwasher'],
  Outside: ['Private terrace', 'Free parking on the street', 'Outdoor dining table'],
};
const reviews = [
  { name: 'Hana Kim', when: 'December 2026', text: 'Exactly as described. The terrace at sunset was the highlight of the trip.' },
  { name: 'Luis Ferreira', when: 'November 2026', text: 'Spotless, quiet and easy to find. The host answered within minutes.' },
];
const about = 'A restored vineyard cottage on the slope above Pinhão, with two bedrooms, a stone-floored kitchen and a terrace that looks straight down the river. Mornings are quiet; the village bakery is a ten minute walk. The road up is narrow but paved, and there is parking beside the gate. We leave a bottle from the family vineyard for every arrival.';
const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const NIGHTLY = 131, CLEANING = 45;

export default function Listing() {
  const compact = useCompact();
  const { toast } = useToast();
  const today = new Date();
  const [from, setFrom] = useState<Date | null>(addDays(today, 14));
  const [to, setTo] = useState<Date | null>(addDays(today, 19));
  const [guests, setGuests] = useState<number | null>(2);
  const [saved, setSaved] = useState(false);
  const [more, setMore] = useState<'about' | 'amenities' | null>(null);
  const [booking, setBooking] = useState(false);
  const [requested, setRequested] = useState(false);

  const nights = from && to ? Math.round((to.getTime() - from.getTime()) / 86400000) : 0;
  const total = nights * NIGHTLY + (nights ? CLEANING : 0);
  const problem = nights === 0 ? 'Choose your dates.' : nights < 2 ? 'This home needs at least 2 nights.' : undefined;

  const save = () => { setSaved(!saved); toast({ title: saved ? 'Removed from saved' : 'Saved to Douro weekend', timeout: 2500 }); };
  const share = [
    { label: 'Copy link', icon: <LinkIcon />, onSelect: () => { void navigator.clipboard?.writeText(location.href); toast({ title: 'Link copied', timeout: 2000 }); } },
    { label: 'Share by email', icon: <ShareIcon />, onSelect: () => { location.href = `mailto:?body=${encodeURIComponent(location.href)}`; } },
  ];

  const form = requested ? (
    <div className="ld-done" role="status">
      <span className="ld-tick"><CheckIcon /></span>
      <strong>Request sent</strong>
      <p className="ld-muted">Inês usually replies within an hour. You pay only if she accepts.</p>
      <Button variant="secondary" fullWidth onClick={() => { setRequested(false); setBooking(false); }}>Change request</Button>
    </div>
  ) : (
    <div className="ld-form">
      <div className="ld-dates">
        <DatePicker label="Check in" value={from} min={today} onValueChange={(d) => { setFrom(d); if (to && to <= d) setTo(null); }} />
        <DatePicker label="Check out" value={to} min={from ? addDays(from, 1) : today} onValueChange={setTo} />
      </div>
      <NumberField label="Guests" value={guests} min={1} max={4} onValueChange={setGuests} description="Sleeps 4" />
      {nights > 0 && (
        <dl className="ld-price">
          <div><dt>€{NIGHTLY} × {nights} nights</dt><dd>€{nights * NIGHTLY}</dd></div>
          <div><dt>Cleaning fee</dt><dd>€{CLEANING}</dd></div>
          <div className="ld-total"><dt>Total</dt><dd>€{total}</dd></div>
        </dl>
      )}
      {problem && <Alert variant="warning" title={problem} />}
      <Button fullWidth size="lg" disabled={!!problem || !guests} onClick={() => setRequested(true)}>Request to book</Button>
      <p className="ld-muted ld-center">You will not be charged yet.</p>
    </div>
  );

  const photos = [0, 1, 2, 3, 0].map((tone, n) => <div key={n} className="ld-photo" data-tone={tone} role="img" aria-label={`Photo ${n + 1} of 5`} />);

  return (
    <div className="ld">
      {compact && (
        <TopBar
          title="Vineyard cottage"
          leading={<Button variant="ghost" iconOnly aria-label="Back to results" iconStart={<BackIcon />} />}
          actions={
            <>
              <ActionSheet title="Share this home" actions={share} trigger={<Button variant="ghost" iconOnly aria-label="Share" iconStart={<ShareIcon />} />} />
              <Button variant="ghost" iconOnly aria-label="Save" aria-pressed={saved} className="ld-save" iconStart={<HeartIcon />} onClick={save} />
            </>
          }
        />
      )}
      <main className="ld-scroll" tabIndex={0}>
        <div className="ld-page">
          {!compact && (
            <header className="ld-head">
              <h1>Vineyard cottage with a terrace</h1>
              <div>
                <Menu align="end" groups={[share]} trigger={<Button variant="ghost" size="sm" iconStart={<ShareIcon />}>Share</Button>} />
                <Button variant="ghost" size="sm" aria-pressed={saved} className="ld-save" iconStart={<HeartIcon />} onClick={save}>{saved ? 'Saved' : 'Save'}</Button>
              </div>
            </header>
          )}
          <div className="ld-photos" tabIndex={compact ? 0 : undefined} role="group" aria-label="Photos">{photos}</div>
          <div className="ld-columns">
            <div className="ld-content">
              <section>
                {compact && <h1>Vineyard cottage with a terrace</h1>}
                <p>Entire home in Pinhão, Douro Valley</p>
                <p className="ld-muted">4 guests · 2 bedrooms · 3 beds · 1 bathroom</p>
                <p className="ld-rating"><StarIcon />4.97 · <a href="#reviews">128 reviews</a></p>
              </section>
              <section>
                <ListGroup>
                  <ListRow leading={<Avatar name="Inês Duarte" />} title="Hosted by Inês" subtitle="Superhost · 6 years hosting" />
                  <ListRow leading={<CheckIcon />} title="Self check-in" subtitle="Lockbox by the front door" />
                  <ListRow leading={<CheckIcon />} title="Free cancellation" subtitle="Until 5 days before you arrive" />
                </ListGroup>
              </section>
              <section>
                <h2>About this place</h2>
                <p className="ld-clamp">{about}</p>
                <Button variant="secondary" size="sm" onClick={() => setMore('about')}>Read more</Button>
              </section>
              <section>
                <h2>What this place offers</h2>
                <ul className="ld-amenities">{Object.values(amenities).flat().slice(0, 6).map((a) => <li key={a}><CheckIcon />{a}</li>)}</ul>
                <Button variant="secondary" size="sm" onClick={() => setMore('amenities')}>Show all {Object.values(amenities).flat().length} amenities</Button>
              </section>
              <section id="reviews">
                <h2>Reviews</h2>
                <div className="ld-reviews">
                  {reviews.map((r) => (
                    <Card key={r.name}>
                      <div className="ld-who"><Avatar name={r.name} size="sm" /><div><strong>{r.name}</strong><span className="ld-muted">{r.when}</span></div></div>
                      <p>{r.text}</p>
                    </Card>
                  ))}
                </div>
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
            {!compact && <aside aria-label="Book"><Card variant="raised" className="ld-book"><p><strong className="ld-big">€{NIGHTLY}</strong> a night</p>{form}</Card></aside>}
          </div>
        </div>
      </main>
      {compact && (
        <footer className="ld-bar">
          <div><strong>{nights ? `€${total}` : `€${NIGHTLY} a night`}</strong><span className="ld-muted">{from && to ? `${day(from)} to ${day(to)}` : 'Add dates'}</span></div>
          <BottomSheet title="Your stay" open={booking} onOpenChange={setBooking} trigger={<Button size="lg">Reserve</Button>}>{form}</BottomSheet>
        </footer>
      )}
      <Dialog open={more !== null} onOpenChange={(o) => !o && setMore(null)} title={more === 'amenities' ? 'What this place offers' : 'About this place'}>
        {more === 'amenities'
          ? Object.entries(amenities).map(([group, items]) => <ListGroup key={group} header={group}>{items.map((a) => <ListRow key={a} title={a} />)}</ListGroup>)
          : <p>{about}</p>}
      </Dialog>
    </div>
  );
}
