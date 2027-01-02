/**
 * Confirm, then succeed.
 * Desktop: decisions on the left, the price you are agreeing to on the right.
 * Phone: the same order in one column, with the commit button pinned in reach.
 */
import { useEffect, useRef, useState } from 'react';
import { Alert, BackIcon, Button, Card, CalendarIcon, CheckIcon, CopyIcon, DateRangePicker, Dialog, DownloadIcon, ListGroup, ListRow, NumberField, RadioGroup, Textarea, TopBar, useCompact, useToast } from '../../../src';
import { Scene, type Place } from './shared/scenes';
import './booking.css';

const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const range = (a: Date, b: Date) => (a.getMonth() === b.getMonth() ? `${a.getDate()}–${day(b)}` : `${day(a)} – ${day(b)}`);
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Saved methods only: card numbers belong in your payment provider's own fields. */
const methods = [
  { value: 'visa', label: 'Visa ending 4417', description: 'Expires 08/29' },
  { value: 'expired', label: 'Mastercard ending 0341', description: 'Expired 01/25' },
  { value: 'paypal', label: 'PayPal', description: 'priya@example.com' },
];

/** Hands the browser a small file: a calendar entry or a receipt. */
const download = (name: string, type: string, text: string) => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
};
const stamp = (d: Date) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;

export type Stay = { title: string; price: number; rating: number; scene?: Place };
const vineyard: Stay = { title: 'Vineyard cottage with a terrace', price: 131, rating: 4.97, scene: 'vineyard' };

type Props = { stay?: Stay; initial?: { from: Date; to: Date; guests: number }; onBack?: () => void; onViewTrip?: () => void; onExplore?: () => void };

export default function Booking({ stay = vineyard, initial, onBack, onViewTrip, onExplore }: Props) {
  const compact = useCompact();
  const { toast } = useToast();
  const today = new Date();
  const [trip, setTrip] = useState(() => initial ?? { from: addDays(today, 21), to: addDays(today, 26), guests: 2 });
  const [draft, setDraft] = useState(trip);
  const [editing, setEditing] = useState<'dates' | 'guests' | null>(null);
  const [method, setMethod] = useState('visa');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'review' | 'paying' | 'declined' | 'done'>('review');
  const declined = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === 'declined') declined.current?.focus(); }, [state]);
  const back = () => (onBack ? onBack() : toast({ title: 'Back to the listing', timeout: 2000 }));

  const nights = Math.round((trip.to.getTime() - trip.from.getTime()) / 86400000);
  const total = nights * (stay.price + 2) + 45;
  const short = nights < 2;
  const edit = (what: 'dates' | 'guests') => { setDraft(trip); setEditing(what); };

  const pay = () => {
    setState('paying');
    setTimeout(() => setState(method === 'expired' ? 'declined' : 'done'), 900);
  };
  const commit = <Button size="lg" fullWidth disabled={short} loading={state === 'paying'} onClick={pay}>Confirm and pay €{total}</Button>;

  if (state === 'done') {
    return (
      <div className="bk">
        <main className="bk-scroll">
          <div className="bk-success">
            <div className="bk-art"><div className="bk-art-picture"><Scene place={stay.scene ?? 'vineyard'} view="terrace" /></div><span className="bk-tick"><CheckIcon /></span></div>
            <h1 tabIndex={-1} ref={(h) => h?.focus()}>Your stay is booked</h1>
            <p className="bk-muted">We emailed the receipt to priya@example.com. Inês will send arrival details the day before.</p>
            <Card className="bk-code">
              <div><span className="bk-muted">Confirmation code</span><strong>WF-8K2M-41</strong></div>
              <Button variant="secondary" size="sm" iconStart={<CopyIcon />} onClick={() => { void navigator.clipboard?.writeText('WF-8K2M-41'); toast({ title: 'Code copied', timeout: 2000 }); }}>Copy</Button>
            </Card>
            <ListGroup header="What happens next">
              <ListRow leading={<CalendarIcon />} title={range(trip.from, trip.to)} subtitle="Add to your calendar" onPress={() => download('stay.ics', 'text/calendar', `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:WF-8K2M-41\r\nDTSTART;VALUE=DATE:${stamp(trip.from)}\r\nDTEND;VALUE=DATE:${stamp(trip.to)}\r\nSUMMARY:${stay.title}\r\nEND:VEVENT\r\nEND:VCALENDAR`)} />
              <ListRow leading={<DownloadIcon />} title="Receipt" subtitle={`€${total} paid`} onPress={() => download('receipt.txt', 'text/plain', `Wayfare receipt WF-8K2M-41\n${stay.title}\n${range(trip.from, trip.to)}\nTotal paid: EUR ${total}`)} />
              <ListRow leading={<CheckIcon />} title="Free cancellation" subtitle={`Until ${day(addDays(trip.from, -5))}`} />
            </ListGroup>
            <div className="bk-actions">
              <Button fullWidth={compact} onClick={() => (onViewTrip ? onViewTrip() : toast({ title: 'Opening your trips', timeout: 2000 }))}>View trip</Button>
              <Button variant="secondary" fullWidth={compact} onClick={() => { if (onExplore) return onExplore(); setState('review'); setMessage(''); }}>Book another stay</Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const summary = (
    <Card className="bk-summary">
      <div className="bk-home"><span className="bk-thumb"><Scene place={stay.scene ?? 'vineyard'} /></span><div><strong>{stay.title}</strong><span className="bk-muted">Entire home · {stay.rating.toFixed(2)}</span></div></div>
      <dl>
        <div><dt>€{stay.price} × {nights} nights</dt><dd>€{nights * stay.price}</dd></div>
        <div><dt>Cleaning fee</dt><dd>€45</dd></div>
        <div><dt>City tax</dt><dd>€{nights * 2}</dd></div>
        <div className="bk-total"><dt>Total</dt><dd>€{total}</dd></div>
      </dl>
    </Card>
  );

  return (
    <div className="bk">
      {compact && <TopBar headingLevel={1} title="Confirm and pay" onBack={back} />}
      <main className="bk-scroll" tabIndex={0}>
        <div className="bk-page">
          {!compact && (
            <header className="bk-head">
              <Button variant="ghost" iconOnly aria-label="Back" iconStart={<BackIcon />} onClick={back} />
              <h1>Confirm and pay</h1>
            </header>
          )}
          <div className="bk-columns">
            <div className="bk-steps">
              {compact && summary}
              <section>
                <h2>Your trip</h2>
                <ListGroup>
                  <ListRow title="Dates" subtitle={range(trip.from, trip.to)} trailing={<Button variant="ghost" size="sm" aria-label="Edit dates" onClick={() => edit('dates')}>Edit</Button>} />
                  <ListRow title="Guests" subtitle={`${trip.guests} ${trip.guests === 1 ? 'guest' : 'guests'}`} trailing={<Button variant="ghost" size="sm" aria-label="Edit guests" onClick={() => edit('guests')}>Edit</Button>} />
                </ListGroup>
              </section>
              <section>
                <RadioGroup variant="card" label="Pay with" options={methods} value={method} onValueChange={(v) => { setMethod(v); setState('review'); }} />
                {state === 'declined' && <div ref={declined} tabIndex={-1} className="bk-declined"><Alert variant="destructive" title="The payment was declined">This card has expired. Nothing was charged. Choose another way to pay.</Alert></div>}
              </section>
              <section>
                <h2>Say hello</h2>
                <Textarea label="Message to Inês (optional)" description="Say who is coming and when you expect to arrive." rows={3} maxLength={500} showCount value={message} onChange={(e) => setMessage(e.target.value)} />
                <p className="bk-muted">Free cancellation until {day(addDays(trip.from, -5))}. After that, the first night isn’t refunded.</p>
              </section>
              {!compact && <div>{commit}</div>}
            </div>
            {!compact && <aside aria-label="Price details">{summary}</aside>}
          </div>
        </div>
      </main>
      {compact && <footer className="bk-bar">{commit}</footer>}
      <Dialog
        size="sm"
        open={editing !== null}
        onOpenChange={(o) => !o && setEditing(null)}
        title={editing === 'guests' ? 'Change guests' : 'Change dates'}
        footer={<Button disabled={editing === 'dates' && Math.round((draft.to.getTime() - draft.from.getTime()) / 86400000) < 2} onClick={() => { setTrip(draft); setEditing(null); toast({ title: 'Price updated', timeout: 2000 }); }}>{editing === 'guests' ? 'Update guests' : 'Update dates'}</Button>}
      >
        {editing === 'guests'
          ? <NumberField layout="row" label="Guests" description="Sleeps 4" min={1} max={4} value={draft.guests} onValueChange={(v) => setDraft({ ...draft, guests: v ?? 1 })} />
          : <DateRangePicker label="Dates" presets={[]} min={today} value={{ start: draft.from, end: draft.to }} onValueChange={({ start, end }) => setDraft({ ...draft, from: start, to: end })} />}
      </Dialog>
    </div>
  );
}
