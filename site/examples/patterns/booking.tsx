/**
 * Confirm, then succeed.
 * Desktop: decisions on the left, the price you are agreeing to on the right.
 * Phone: the same order in one column, with the commit button pinned in reach.
 */
import { useState } from 'react';
import { Alert, BackIcon, Button, Card, CalendarIcon, CheckIcon, CopyIcon, DatePicker, Dialog, DownloadIcon, ListGroup, ListRow, NumberField, RadioGroup, Textarea, TopBar, useCompact, useToast } from '../../../src';
import './booking.css';

const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Saved methods only: card numbers belong in your payment provider's own fields. */
const methods = [
  { value: 'visa', label: 'Visa ending 4417', description: 'Expires 08/29' },
  { value: 'expired', label: 'Mastercard ending 0341', description: 'Use this one to see a declined payment' },
  { value: 'paypal', label: 'PayPal', description: 'priya@example.com' },
];

export default function Booking() {
  const compact = useCompact();
  const { toast } = useToast();
  const today = new Date();
  const [trip, setTrip] = useState({ from: addDays(today, 21), to: addDays(today, 26), guests: 2 });
  const [draft, setDraft] = useState(trip);
  const [editing, setEditing] = useState<'dates' | 'guests' | null>(null);
  const [method, setMethod] = useState('visa');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'review' | 'paying' | 'declined' | 'done'>('review');
  const [missing, setMissing] = useState(false);

  const nights = Math.round((trip.to.getTime() - trip.from.getTime()) / 86400000);
  const total = nights * 131 + 45 + nights * 2;
  const edit = (what: 'dates' | 'guests') => { setDraft(trip); setEditing(what); };

  const pay = () => {
    if (!message.trim()) {
      setMissing(true);
      document.querySelector<HTMLTextAreaElement>('.bk textarea')?.focus();
      return;
    }
    setState('paying');
    setTimeout(() => setState(method === 'expired' ? 'declined' : 'done'), 900);
  };
  const commit = <Button size="lg" fullWidth={compact} loading={state === 'paying'} onClick={pay}>Confirm and pay €{total}</Button>;

  if (state === 'done') {
    return (
      <div className="bk">
        <main className="bk-scroll">
          <div className="bk-success">
            <span className="bk-tick"><CheckIcon /></span>
            <h1 tabIndex={-1} ref={(h) => h?.focus()}>Your stay is booked</h1>
            <p className="bk-muted">We emailed the receipt to priya@example.com. Inês will send arrival details the day before.</p>
            <Card className="bk-code">
              <div><span className="bk-muted">Confirmation code</span><strong>WF-8K2M-41</strong></div>
              <Button variant="secondary" size="sm" iconStart={<CopyIcon />} onClick={() => { void navigator.clipboard?.writeText('WF-8K2M-41'); toast({ title: 'Code copied', timeout: 2000 }); }}>Copy</Button>
            </Card>
            <ListGroup header="What happens next">
              <ListRow leading={<CalendarIcon />} title={`${day(trip.from)} to ${day(trip.to)}`} subtitle="Add the dates to your calendar" onPress={() => toast({ title: 'Connect to your calendar export' })} />
              <ListRow leading={<DownloadIcon />} title="Receipt" subtitle={`€${total} paid`} onPress={() => toast({ title: 'Connect to your receipt file' })} />
              <ListRow leading={<CheckIcon />} title="Free cancellation" subtitle={`Until ${day(addDays(trip.from, -5))}`} />
            </ListGroup>
            <div className="bk-actions">
              <Button fullWidth={compact}>View trip</Button>
              <Button variant="secondary" fullWidth={compact} onClick={() => { setState('review'); setMessage(''); }}>Book another stay</Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const summary = (
    <Card className="bk-summary">
      <div className="bk-home"><span className="bk-thumb" aria-hidden="true" /><div><strong>Vineyard cottage with a terrace</strong><span className="bk-muted">Entire home · 4.97 (128)</span></div></div>
      <dl>
        <div><dt>€131 × {nights} nights</dt><dd>€{nights * 131}</dd></div>
        <div><dt>Cleaning fee</dt><dd>€45</dd></div>
        <div><dt>City tax</dt><dd>€{nights * 2}</dd></div>
        <div className="bk-total"><dt>Total (EUR)</dt><dd>€{total}</dd></div>
      </dl>
    </Card>
  );

  return (
    <div className="bk">
      {compact && <TopBar headingLevel={1} title="Confirm and pay" onBack={() => toast({ title: 'Back to the listing' })} />}
      <main className="bk-scroll" tabIndex={0}>
        <div className="bk-page">
          {!compact && (
            <header className="bk-head">
              <Button variant="ghost" iconOnly aria-label="Back" iconStart={<BackIcon />} onClick={() => toast({ title: 'Back to the listing' })} />
              <h1>Confirm and pay</h1>
            </header>
          )}
          <div className="bk-columns">
            <div className="bk-steps">
              {compact && summary}
              {state === 'declined' && <Alert variant="destructive" title="The payment was declined">Your card was not charged and your dates are still held. Choose another method and try again.</Alert>}
              <section>
                <h2>Your trip</h2>
                <ListGroup>
                  <ListRow title="Dates" subtitle={`${day(trip.from)} to ${day(trip.to)}`} trailing={<Button variant="ghost" size="sm" aria-label="Edit dates" onClick={() => edit('dates')}>Edit</Button>} />
                  <ListRow title="Guests" subtitle={`${trip.guests} ${trip.guests === 1 ? 'guest' : 'guests'}`} trailing={<Button variant="ghost" size="sm" aria-label="Edit guests" onClick={() => edit('guests')}>Edit</Button>} />
                </ListGroup>
              </section>
              <section>
                <RadioGroup variant="card" label="Pay with" options={methods} value={method} onValueChange={(v) => { setMethod(v); setState('review'); }} />
              </section>
              <section>
                <h2>Before you book</h2>
                <Textarea label="Message to Inês" description="Say who is coming and when you expect to arrive." rows={3} maxLength={500} showCount value={message} error={missing && !message.trim() ? 'Write a short message to your host.' : undefined} onChange={(e) => setMessage(e.target.value)} />
                <p className="bk-muted">Free cancellation until {day(addDays(trip.from, -5))}. After that the first night is not refunded.</p>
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
        footer={<Button disabled={draft.to <= draft.from} onClick={() => { setTrip(draft); setEditing(null); toast({ title: 'Price updated', timeout: 2000 }); }}>Save</Button>}
      >
        {editing === 'guests'
          ? <NumberField label="Guests" min={1} max={4} value={draft.guests} onValueChange={(v) => setDraft({ ...draft, guests: v ?? 1 })} />
          : (
            <>
              <DatePicker label="Check in" min={today} value={draft.from} onValueChange={(from) => setDraft({ ...draft, from, to: draft.to > from ? draft.to : addDays(from, 2) })} />
              <DatePicker label="Check out" min={addDays(draft.from, 1)} value={draft.to} onValueChange={(to) => setDraft({ ...draft, to })} />
            </>
          )}
      </Dialog>
    </div>
  );
}
