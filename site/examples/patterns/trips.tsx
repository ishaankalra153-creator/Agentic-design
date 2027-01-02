/**
 * Manage what you already have, including a guarded cancel flow.
 * Desktop: trips on the left, the chosen one beside it.
 * Phone: the list, then a screen per trip. Steps open as a sheet.
 */
import { useState } from 'react';
import { Alert, Avatar, Badge, Button, Card, CheckIcon, Dialog, DialogClose, EmptyState, ListGroup, ListRow, PinIcon, RadioGroup, StarIcon, SuitcaseIcon, TabBar, Tabs, HeartIcon, SearchIcon, UserIcon, Textarea, TopBar, ChatIcon, CalendarIcon, useCompact, useToast } from '../../../src';
import { Scene, type Place } from './shared/scenes';
import './trips.css';

type Status = 'upcoming' | 'past' | 'cancelled';
type Trip = { id: string; place: string; home: string; dates: string; total: number; status: Status; scene: Place; nights: number; guests: number; code: string; host: string; daysAway?: number; reviewed?: boolean };

const initial: Trip[] = [
  { id: 't2', place: 'Sagres', home: 'Whitewashed house above the bay', dates: '3–6 Jan', nights: 3, guests: 2, total: 471, status: 'upcoming', scene: 'coast', daysAway: 1, code: 'WF-3QD7-19', host: 'Rui Matos' },
  { id: 't1', place: 'Pinhão', home: 'Vineyard cottage with a terrace', dates: '23–28 Jan', nights: 5, guests: 2, total: 710, status: 'upcoming', scene: 'vineyard', daysAway: 21, code: 'WF-8K2M-41', host: 'Inês Duarte' },
  { id: 't4', place: 'Gerês', home: 'Cedar cabin with a wood stove', dates: '12–15 Mar', nights: 3, guests: 4, total: 339, status: 'upcoming', scene: 'cabin', daysAway: 69, code: 'WF-5LTA-02', host: 'Marta Nunes' },
  { id: 't3', place: 'Porto', home: 'Top-floor flat by the cathedral', dates: '12–15 Oct 2026', nights: 3, guests: 2, total: 399, status: 'past', scene: 'city', code: 'WF-1HBE-88', host: 'Tiago Lopes' },
  { id: 't5', place: 'Lisbon', home: 'Tiled loft on a quiet street', dates: '4–6 Jun 2026', nights: 2, guests: 1, total: 299, status: 'past', scene: 'loft', reviewed: true, code: 'WF-9XCV-34', host: 'Sofia Reis' },
  { id: 't6', place: 'Ericeira', home: 'Surf studio two minutes from sand', dates: '18–21 Sep 2026', nights: 3, guests: 2, total: 297, status: 'cancelled', scene: 'surf', code: 'WF-2MPK-60', host: 'Bruno Sá' },
];
const navItems = [
  { value: 'explore', label: 'Explore', icon: <SearchIcon variant="outline" />, activeIcon: <SearchIcon /> },
  { value: 'saved', label: 'Saved', icon: <HeartIcon variant="outline" />, activeIcon: <HeartIcon /> },
  { value: 'trips', label: 'Trips', icon: <SuitcaseIcon variant="outline" />, activeIcon: <SuitcaseIcon /> },
  { value: 'profile', label: 'Profile', icon: <UserIcon variant="outline" />, activeIcon: <UserIcon /> },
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

  const when = (t: Trip) => (t.daysAway === 1 ? 'Tomorrow' : `In ${t.daysAway} days`);
  const badge = (t: Trip) => (
    t.status === 'upcoming' ? <Badge size="sm" dot variant={t.daysAway! <= 3 ? 'warning' : 'neutral'}>{when(t)}</Badge>
    : t.status === 'cancelled' ? <Badge size="sm" dot variant="destructive">Refunded</Badge>
    : <Badge size="sm" dot variant={t.reviewed ? 'success' : 'primary'}>{t.reviewed ? 'Reviewed' : 'Review due'}</Badge>
  );

  const detail = (t: Trip) => (
    <article className="tp-detail" aria-label={`Trip to ${t.place}`}>
      <div className="tp-photo"><Scene place={t.scene} view={t.status === 'past' ? 'terrace' : 'outside'} /></div>
      <header className="tp-title">
        <div><h2>{t.place}</h2><p className="tp-muted">{t.home}</p></div>
        {badge(t)}
      </header>
      {t.status === 'upcoming' && t.daysAway! <= 3 && <Alert title="Check-in opens tomorrow at 15:00">Your door code arrives by message two hours before.</Alert>}
      {t.status === 'cancelled' && <Alert title={`€${t.total} refunded`}>Sent to your Visa on 2 September. Banks take 5 to 10 working days.</Alert>}
      <ListGroup header="Your stay">
        <ListRow leading={<CalendarIcon />} title={t.dates} subtitle={`${t.nights} nights · ${t.guests} ${t.guests === 1 ? 'guest' : 'guests'}`} />
        <ListRow leading={<Avatar name={t.host} size="sm" tinted />} title={`Hosted by ${t.host}`} subtitle={t.status === 'upcoming' ? 'Usually replies within an hour' : undefined} trailing={t.status === 'upcoming' ? <Button variant="secondary" size="sm" iconStart={<ChatIcon />} onClick={() => start(t, 'message')}>Message</Button> : undefined} />
        {t.status === 'upcoming' && <ListRow leading={<PinIcon />} title="Get directions" onPress={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.place}, Portugal`)}`, '_blank', 'noreferrer')} />}
      </ListGroup>
      <ListGroup header="Booking">
        <ListRow title="Confirmation code" trailing={<span className="tp-num">{t.code}</span>} />
        <ListRow title={t.status === 'cancelled' ? 'Total refunded' : 'Total paid'} trailing={<span className="tp-num">€{t.total}</span>} />
      </ListGroup>
      {t.status === 'upcoming' && <div className="tp-danger"><p className="tp-muted">{t.daysAway! < 5 ? 'Cancelling now keeps the first night.' : 'Free to cancel until 5 days before check-in.'}</p><Button variant="destructive" onClick={() => start(t, 'reason')}>Cancel booking</Button></div>}
      {t.status === 'past' && !t.reviewed && <Button iconStart={<StarIcon />} onClick={() => start(t, 'rate')}>Write a review</Button>}
      {t.status !== 'upcoming' && <Button variant="secondary" onClick={() => (onExplore ? onExplore() : toast({ title: 'Opening search', timeout: 2000 }))}>Book again</Button>}
    </article>
  );

  const cards = (items: Trip[]) => items.length ? (
    <ul className="tp-cards">
      {items.map((t) => (
        <li key={t.id}>
          <Card interactive selected={!compact && open?.id === t.id} className="tp-card">
            <span className="tp-thumb"><Scene place={t.scene} /></span>
            <div>
              <button type="button" className="tp-link" aria-current={!compact && open?.id === t.id ? 'true' : undefined} onClick={() => setOpenId(t.id)}>{t.place}</button>
              <span className="tp-muted">{t.dates}</span>
              {badge(t)}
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
      {compact && !showDetail && (
        <TabBar floating items={navItems} value="trips" onValueChange={(v) => { if (v === 'explore' && onExplore) onExplore(); else if (v !== 'trips') toast({ title: 'Connect this tab to your own screen', timeout: 2000 }); }} />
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
