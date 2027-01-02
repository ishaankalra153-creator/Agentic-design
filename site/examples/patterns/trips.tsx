/**
 * Manage what you already have, including a guarded cancel flow.
 * Desktop: trips on the left, the chosen one beside it.
 * Phone: the list, then a screen per trip. Steps open as a sheet.
 */
import { useState } from 'react';
import { Badge, Button, Card, CheckIcon, Dialog, DialogClose, EmptyState, ListGroup, ListRow, PinIcon, RadioGroup, StarIcon, SuitcaseIcon, Tabs, Textarea, ToggleGroup, TopBar, ChatIcon, CalendarIcon, useCompact, useToast } from '../../../src';
import './trips.css';

type Status = 'upcoming' | 'past' | 'cancelled';
type Trip = { id: string; place: string; home: string; dates: string; total: number; status: Status; tone: number; daysAway?: number; reviewed?: boolean };

const initial: Trip[] = [
  { id: 't1', place: 'Pinhão', home: 'Vineyard cottage with a terrace', dates: '23 to 28 Jan', total: 710, status: 'upcoming', tone: 1, daysAway: 21 },
  { id: 't2', place: 'Sagres', home: 'Whitewashed house above the bay', dates: '3 to 6 Jan', total: 471, status: 'upcoming', tone: 0, daysAway: 1 },
  { id: 't3', place: 'Porto', home: 'Top-floor flat by the cathedral', dates: '12 to 15 Oct 2026', total: 399, status: 'past', tone: 2 },
];
const reasons = [
  { value: 'plans', label: 'My plans changed' },
  { value: 'dates', label: 'I need different dates' },
  { value: 'place', label: 'I found somewhere else' },
  { value: 'other', label: 'Something else' },
];
const empty: Record<Status, string> = { upcoming: 'No trips coming up', past: 'No past trips', cancelled: 'Nothing cancelled' };

export default function Trips() {
  const compact = useCompact();
  const { toast } = useToast();
  const [trips, setTrips] = useState(initial);
  const [tab, setTab] = useState<Status>('upcoming');
  const [openId, setOpenId] = useState<string | null>(null);
  const [flow, setFlow] = useState<'reason' | 'review' | 'done' | 'rate' | null>(null);
  const [reason, setReason] = useState('');
  const [stars, setStars] = useState('');
  const [note, setNote] = useState('');
  const [target, setTarget] = useState<Trip | null>(null);

  const list = trips.filter((t) => t.status === tab);
  const open = trips.find((t) => t.id === openId) ?? (compact ? undefined : list[0]);
  // Inside five days the first night is kept.
  const fee = target && (target.daysAway ?? 99) < 5 ? Math.round(target.total / 3) : 0;
  const start = (t: Trip, step: 'reason' | 'rate') => { setTarget(t); setReason(''); setStars(''); setNote(''); setFlow(step); };
  const cancel = () => { setTrips(trips.map((t) => (t.id === target!.id ? { ...t, status: 'cancelled' } : t))); setOpenId(null); setFlow('done'); };

  const detail = (t: Trip) => (
    <article className="tp-detail" aria-label={`Trip to ${t.place}`}>
      <div className="tp-photo" data-tone={t.tone} aria-hidden="true" />
      <div>
        <h2>{t.place}</h2>
        <p className="tp-muted">{t.home}</p>
      </div>
      <ListGroup>
        <ListRow leading={<CalendarIcon />} title={t.dates} subtitle="Check in 15:00 · check out 11:00" />
        <ListRow leading={<PinIcon />} title="Get directions" onPress={() => toast({ title: 'Opens your maps app' })} />
        <ListRow leading={<ChatIcon />} title="Message your host" onPress={() => toast({ title: 'Opens the conversation' })} />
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
    <EmptyState icon={<SuitcaseIcon />} title={empty[tab]} description={tab === 'upcoming' ? 'When you book a stay, it appears here.' : undefined} actions={tab === 'upcoming' ? <Button onClick={() => toast({ title: 'Opens search' })}>Find a stay</Button> : undefined} />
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
        title={flow === 'rate' ? `How was ${target?.place}?` : flow === 'done' ? 'Booking cancelled' : flow === 'review' ? 'Check your refund' : 'Why are you cancelling?'}
        description={flow === 'reason' ? 'Step 1 of 2. Only Wayfare sees this.' : flow === 'review' ? 'Step 2 of 2.' : undefined}
        footer={
          flow === 'reason' ? <Button disabled={!reason} onClick={() => setFlow('review')}>Continue</Button>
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
        {flow === 'done' && target && (
          <div className="tp-done" role="status">
            <span className="tp-tick"><CheckIcon /></span>
            <p>€{target.total - fee} is on its way to your original payment method.</p>
          </div>
        )}
        {flow === 'rate' && (
          <div className="tp-rate">
            <ToggleGroup aria-label="Rating out of 5" options={['1', '2', '3', '4', '5'].map((n) => ({ value: n, label: `${n} ★` }))} value={stars ? [stars] : []} onValueChange={(v) => setStars(v[0] ?? '')} />
            <Textarea label="What should the next guest know?" rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
        )}
      </Dialog>
    </div>
  );
}
