/**
 * Manage what you already have, including a guarded cancel flow.
 * Desktop: trips on the left, the chosen one beside it.
 * Phone: the list, then a screen per trip. Steps open as a sheet.
 */
import { useState } from 'react';
import { Badge, Button, Card, CheckIcon, Dialog, DialogClose, EmptyState, ListGroup, ListRow, PinIcon, RadioGroup, StarIcon, SuitcaseIcon, Tabs, Textarea, TopBar, ChatIcon, CalendarIcon, useCompact, useToast } from '../../../src';
import './trips.css';

type Status = 'upcoming' | 'past' | 'cancelled';
type Trip = { id: string; place: string; home: string; dates: string; total: number; status: Status; tone: number; nights: number; daysAway?: number; reviewed?: boolean };

const initial: Trip[] = [
  { id: 't1', place: 'Pinhão', home: 'Vineyard cottage with a terrace', dates: '23–28 Jan', nights: 5, total: 710, status: 'upcoming', tone: 1, daysAway: 21 },
  { id: 't2', place: 'Sagres', home: 'Whitewashed house above the bay', dates: '3–6 Jan', nights: 3, total: 471, status: 'upcoming', tone: 0, daysAway: 1 },
  { id: 't3', place: 'Porto', home: 'Top-floor flat by the cathedral', dates: '12–15 Oct 2026', nights: 3, total: 399, status: 'past', tone: 2 },
];
const reasons = [
  { value: 'plans', label: 'My plans changed' },
  { value: 'dates', label: 'I need different dates' },
  { value: 'place', label: 'I found somewhere else' },
  { value: 'other', label: 'Something else' },
];
const empty: Record<Status, string> = { upcoming: 'No trips coming up', past: 'No past trips', cancelled: 'Nothing cancelled' };

export default function Trips({ onExplore }: { onExplore?: () => void }) {
  const compact = useCompact();
  const { toast } = useToast();
  const [trips, setTrips] = useState(initial);
  const [tab, setTab] = useState<Status>('upcoming');
  const [openId, setOpenId] = useState<string | null>(null);
  const [flow, setFlow] = useState<'reason' | 'review' | 'done' | 'rate' | 'message' | null>(null);
  const [reason, setReason] = useState('');
  const [stars, setStars] = useState('');
  const [note, setNote] = useState('');
  const [target, setTarget] = useState<Trip | null>(null);

  const list = trips.filter((t) => t.status === tab).sort((a, b) => (a.daysAway ?? 0) - (b.daysAway ?? 0));
  const open = trips.find((t) => t.id === openId) ?? (compact ? undefined : list[0]);
  // Inside five days the first night is kept.
  const fee = target && (target.daysAway ?? 99) < 5 ? Math.round(target.total / target.nights) : 0;
  const start = (t: Trip, step: 'reason' | 'rate' | 'message') => { setTarget(t); setReason(''); setStars(''); setNote(''); setFlow(step); };
  const cancel = () => { setTrips(trips.map((t) => (t.id === target!.id ? { ...t, status: 'cancelled' } : t))); setOpenId(null); setTab('cancelled'); setFlow('done'); };

  const detail = (t: Trip) => (
    <article className="tp-detail" aria-label={`Trip to ${t.place}`}>
      <div className="tp-photo" data-tone={t.tone} aria-hidden="true" />
      <div>
        <h2>{t.place}</h2>
        <p className="tp-muted">{t.home}</p>
      </div>
      <ListGroup>
        <ListRow leading={<CalendarIcon />} title={t.dates} subtitle="Check in 15:00 · check out 11:00" />
        <ListRow leading={<PinIcon />} title="Get directions" onPress={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.place}, Portugal`)}`, '_blank', 'noreferrer')} />
        <ListRow leading={<ChatIcon />} title="Message your host" onPress={() => start(t, 'message')} />
        <ListRow title="Total paid" trailing={`€${t.total}`} />
      </ListGroup>
      {t.status === 'upcoming' && <Button variant="secondary" onClick={() => start(t, 'reason')}>Cancel booking</Button>}
      {t.status === 'past' && (t.reviewed ? <p className="tp-muted" role="status">Thanks, your review is published.</p> : <Button iconStart={<StarIcon />} onClick={() => start(t, 'rate')}>Write a review</Button>)}
      {t.status === 'cancelled' && <p className="tp-muted">Cancelled. Any refund reaches you in 5 to 10 working days.</p>}
    </article>
  );

  const cards = (items: Trip[]) => items.length ? (
    <ul className="tp-cards">
      {items.map((t) => (
        <li key={t.id}>
          <Card interactive selected={!compact && open?.id === t.id} className="tp-card">
            <span className="tp-thumb" data-tone={t.tone} aria-hidden="true" />
            <div>
              <button type="button" className="tp-link" aria-current={!compact && open?.id === t.id ? 'true' : undefined} onClick={() => setOpenId(t.id)}>{t.place}</button>
              <span className="tp-muted">{t.dates}</span>
              {t.status === 'upcoming' && <Badge size="sm" variant={t.daysAway! <= 3 ? 'warning' : 'neutral'}>{t.daysAway === 1 ? 'Tomorrow' : `In ${t.daysAway} days`}</Badge>}
              {t.status === 'cancelled' && <Badge size="sm" variant="destructive">Cancelled</Badge>}
            </div>
          </Card>
        </li>
      ))}
    </ul>
  ) : (
    <EmptyState icon={<SuitcaseIcon variant="outline" />} title={empty[tab]} description={tab === 'upcoming' ? 'When you book a stay, it appears here.' : undefined} actions={tab === 'upcoming' ? <Button onClick={() => (onExplore ? onExplore() : toast({ title: 'Opening search', timeout: 2000 }))}>Find a stay</Button> : undefined} />
  );

  const showDetail = compact && open;

  return (
    <div className="tp">
      {showDetail ? (
        <>
          <TopBar title={open.place} backLabel="Trips" onBack={() => setOpenId(null)} />
          <main className="tp-scroll" tabIndex={0}>{detail(open)}</main>
        </>
      ) : (
        <main className="tp-page">
          <div className="tp-list">
            <h1>Trips</h1>
            <Tabs
              aria-label="Trips by status"
              value={tab}
              onValueChange={(v) => { setTab(v as Status); setOpenId(null); }}
              items={(['upcoming', 'past', 'cancelled'] as const).map((s) => ({ value: s, label: s[0]!.toUpperCase() + s.slice(1), count: trips.filter((t) => t.status === s).length, content: cards(trips.filter((t) => t.status === s)) }))}
            />
          </div>
          {!compact && <div className="tp-pane">{open ? detail(open) : <EmptyState title="Select a trip" />}</div>}
        </main>
      )}

      <Dialog
        size="sm"
        open={flow !== null}
        onOpenChange={(o) => !o && setFlow(null)}
        title={flow === 'rate' ? `How was ${target?.place}?` : flow === 'message' ? 'Message your host' : flow === 'done' ? 'Booking cancelled' : flow === 'review' ? 'Check your refund' : 'Why are you cancelling?'}
        description={flow === 'reason' ? 'Step 1 of 2. Only Wayfare sees this.' : flow === 'review' ? 'Step 2 of 2.' : undefined}
        footer={
          flow === 'message' ? <Button disabled={!note.trim()} onClick={() => { setFlow(null); toast({ title: 'Message sent', timeout: 2500 }); }}>Send message</Button>
          : flow === 'reason' ? <Button disabled={!reason} onClick={() => setFlow('review')}>Continue</Button>
          : flow === 'review' ? <><Button variant="ghost" onClick={() => setFlow('reason')}>Back</Button><Button variant="destructive" onClick={cancel}>Cancel booking</Button></>
          : flow === 'rate' ? <Button disabled={!stars} onClick={() => { setTrips(trips.map((t) => (t.id === target!.id ? { ...t, reviewed: true } : t))); setFlow(null); toast({ title: 'Review published', variant: 'success' }); }}>Publish review</Button>
          : <DialogClose render={<Button />}>Done</DialogClose>
        }
      >
        {flow === 'reason' && <RadioGroup label="Reason" options={reasons} value={reason} onValueChange={setReason} />}
        {flow === 'review' && target && (
          <dl className="tp-refund">
            <div><dt>Paid</dt><dd>€{target.total}</dd></div>
            <div><dt>Cancellation fee</dt><dd>€{fee}</dd></div>
            <div className="tp-total"><dt>You get back</dt><dd>€{target.total - fee}</dd></div>
          </dl>
        )}
        {flow === 'done' && target && <EmptyState tone="success" icon={<CheckIcon variant="outline" />} title={`€${target.total - fee} is on its way`} description="It goes back to your original payment method in 5 to 10 working days." />}
        {flow === 'message' && <Textarea label={`About ${target?.place}`} rows={4} value={note} onChange={(e) => setNote(e.target.value)} />}
        {flow === 'rate' && (
          <div className="tp-rate">
            <fieldset className="tp-stars">
              <legend>Your rating</legend>
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} data-on={n <= Number(stars) || undefined}>
                  <input type="radio" name="rating" value={n} checked={stars === String(n)} onChange={() => setStars(String(n))} aria-label={`${n} out of 5`} />
                  <StarIcon />
                </label>
              ))}
            </fieldset>
            <Textarea label="What should the next guest know? (optional)" rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
        )}
      </Dialog>
    </div>
  );
}
