import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertDialog, Avatar, Button, Input, ListGroup, ListRow, Progress, Switch, TabBar, TopBar, useCompact, useToast, BellIcon, ChevronRightIcon, SearchIcon, HeartIcon, InfoIcon, LinkIcon, StarIcon, SuitcaseIcon, UserIcon, FileIcon } from '../../../src';
import { Scene } from './shared/scenes';
import './account.css';

type Screen = 'profile' | 'personal' | 'notifications';
type FieldKey = 'name' | 'preferred' | 'email' | 'phone' | 'emergency';

const fields: { key: FieldKey; label: string; type: string; autoComplete: string; hint: string; required?: boolean }[] = [
  { key: 'name', label: 'Legal name', type: 'text', autoComplete: 'name', hint: 'As it appears on your passport.', required: true },
  { key: 'preferred', label: 'Preferred name', type: 'text', autoComplete: 'nickname', hint: 'What hosts and guests will call you.' },
  { key: 'email', label: 'Email', type: 'email', autoComplete: 'email', hint: 'Booking confirmations go here.', required: true },
  { key: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', hint: 'Hosts can reach you on the day of arrival.' },
  { key: 'emergency', label: 'Emergency contact', type: 'text', autoComplete: 'off', hint: 'A name and phone number.' },
];

const tabs = [
  { value: 'explore', label: 'Explore', icon: <SearchIcon variant="outline" />, activeIcon: <SearchIcon /> },
  { value: 'saved', label: 'Saved', icon: <HeartIcon variant="outline" />, activeIcon: <HeartIcon /> },
  { value: 'trips', label: 'Trips', icon: <SuitcaseIcon variant="outline" />, activeIcon: <SuitcaseIcon /> },
  { value: 'profile', label: 'Profile', icon: <UserIcon variant="outline" />, activeIcon: <UserIcon /> },
];

export default function Account() {
  const { toast } = useToast();
  const [screen, setScreen] = useState<Screen>('profile');
  const [info, setInfo] = useState<Record<FieldKey, string>>({ name: 'Priya Raman', preferred: '', email: 'priya@example.com', phone: '+91 98765 43210', emergency: '' });
  const [editing, setEditing] = useState<FieldKey | null>(null);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string>();
  const [notify, setNotify] = useState({ messages: true, reminders: true, offers: false });
  const [logout, setLogout] = useState(false);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const compact = useCompact();

  // Each screen starts at the top, and focus moves with it.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    main.current?.scrollTo(0, 0);
    main.current?.focus();
  }, [screen]);

  const go = (next: Screen) => { setEditing(null); setError(undefined); setScreen(next); };
  const save = (e: FormEvent) => {
    e.preventDefault();
    const field = fields.find((f) => f.key === editing)!;
    const value = draft.trim();
    if (field.required && !value) return setError(`Enter your ${field.label.toLowerCase()}.`);
    if (field.key === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) return setError('Enter a complete email address.');
    setInfo({ ...info, [field.key]: value });
    setEditing(null);
    toast({ title: `${field.label} saved`, variant: 'success', timeout: 2500 });
  };

  const titles: Record<Screen, string> = { profile: 'Profile', personal: 'Personal info', notifications: 'Notifications' };
  const stub = (title: string) => () => toast({ title });
  const filled = fields.filter((f) => info[f.key]).length;
  const missing = fields.find((f) => !info[f.key]);
  const shown = info.preferred || info.name.split(' ')[0]!;

  const identity = (
    <section className="ac-identity" aria-label="Your profile">
      <Avatar name={info.name} size="xl" tinted />
      <div>
        <strong>{shown}</strong>
        <span className="ac-muted">{info.email}</span>
      </div>
      <dl className="ac-stats">
        <div><dt>Trips</dt><dd>11</dd></div>
        <div><dt>Reviews</dt><dd>8</dd></div>
        <div><dt>Guest since</dt><dd>2022</dd></div>
      </dl>
    </section>
  );

  const overview = (
    <>
      <section className="ac-block" aria-labelledby="ac-next">
        <h2 id="ac-next">Your next trip</h2>
        <button type="button" className="ac-trip ds-focusable" onClick={stub('Connect this card to your trip screen')}>
          <span className="ac-trip-art"><Scene place="coast" /></span>
          <span className="ac-trip-text">
            <strong>Casa Azul, Lisbon</strong>
            <span className="ac-muted">14 to 18 Feb · 2 guests</span>
            <span className="ac-muted">Hosted by Inês</span>
          </span>
          <ChevronRightIcon />
        </button>
      </section>

      {missing && (
        <section className="ac-block ac-complete" aria-labelledby="ac-complete">
          <div>
            <h2 id="ac-complete">Finish your profile</h2>
            <p className="ac-muted">Add your {missing.label.toLowerCase()} so hosts have what they need.</p>
          </div>
          <Progress size="sm" label={`${filled} of ${fields.length} details added`} value={filled} max={fields.length} showValue={false} />
          <Button size="sm" variant="secondary" onClick={() => { go('personal'); setDraft(''); setEditing(missing.key); }}>Add {missing.label.toLowerCase()}</Button>
        </section>
      )}

      {compact && (
        <ListGroup header="Account settings">
          <ListRow leading={<UserIcon variant="outline" />} title="Personal information" onPress={() => go('personal')} />
          <ListRow leading={<BellIcon />} title="Notifications" onPress={() => go('notifications')} />
          <ListRow leading={<LinkIcon />} title="Payments and payouts" onPress={stub('Connect this row to your payments screen')} />
        </ListGroup>
      )}
      <ListGroup header="Support">
        <ListRow leading={<InfoIcon />} title="Get help" subtitle="Help centre and host messages" onPress={stub('Connect this row to your help centre')} />
        <ListRow leading={<FileIcon />} title="Terms and privacy" onPress={stub('Connect this row to your legal pages')} />
      </ListGroup>
    </>
  );

  const personal = (
    <ul className="ac-fields">
      {fields.map((f) => (
        <li key={f.key} data-editing={editing === f.key || undefined}>
          <div className="ac-field-head">
            <div><h2>{f.label}</h2>{editing !== f.key && <p className="ac-muted">{info[f.key] || 'Not provided'}</p>}</div>
            <button type="button" className="ac-edit ds-focusable" disabled={!!editing && editing !== f.key} aria-label={`${editing === f.key ? 'Cancel editing' : info[f.key] ? 'Edit' : 'Add'} ${f.label.toLowerCase()}`} onClick={() => { setError(undefined); setDraft(info[f.key]); setEditing(editing === f.key ? null : f.key); }}>
              {editing === f.key ? 'Cancel' : info[f.key] ? 'Edit' : 'Add'}
            </button>
          </div>
          {editing === f.key && (
            <form onSubmit={save} noValidate>
              <Input autoFocus label={f.label} type={f.type} autoComplete={f.autoComplete} enterKeyHint="done" description={f.hint} error={error} value={draft} onValueChange={(v) => { setDraft(v); setError(undefined); }} />
              <Button type="submit" size="sm">Save</Button>
            </form>
          )}
        </li>
      ))}
    </ul>
  );

  const notifications = (
    <div className="ac-switches">
      {([['messages', 'Messages', 'From hosts and guests'], ['reminders', 'Trip reminders', 'Check-in times and directions'], ['offers', 'Offers', 'Occasional deals and ideas']] as const).map(([key, label, hint]) => (
        <Switch key={key} side="end" label={label} description={hint} checked={notify[key]} onCheckedChange={(v) => setNotify({ ...notify, [key]: v })} />
      ))}
    </div>
  );

  const nav = [
    { value: 'profile', label: 'Overview', icon: <StarIcon /> },
    { value: 'personal', label: 'Personal info', icon: <UserIcon variant="outline" /> },
    { value: 'notifications', label: 'Notifications', icon: <BellIcon /> },
  ] as const;

  return (
    <div className="ac" data-compact={compact || undefined}>
      {compact
        ? screen === 'profile' ? <TopBar largeTitle title="Profile" /> : <TopBar title={titles[screen]} backLabel="Profile" onBack={() => go('profile')} />
        : <header className="ac-top"><strong>Account</strong></header>}
      <main className="ac-scroll" ref={main} tabIndex={-1}>
        <div className="ac-layout">
          {!compact && (
            <aside className="ac-side">
              {identity}
              <nav aria-label="Account">
                {nav.map((n) => <button key={n.value} type="button" className="ac-nav ds-focusable" aria-current={screen === n.value ? 'page' : undefined} onClick={() => go(n.value)}>{n.icon}{n.label}</button>)}
              </nav>
              <div className="ac-side-end">
                <Button variant="ghost" size="sm" onClick={() => setLogout(true)}>Log out</Button>
                <span className="ac-muted">Version 4.12.0</span>
              </div>
            </aside>
          )}
          <div className="ac-content">
            <h1 className={compact ? 'ac-sr' : 'ac-title'}>{screen === 'profile' ? (compact ? 'Your account' : `Hello, ${shown}`) : titles[screen]}</h1>
            {screen === 'profile' && <>{compact && identity}{overview}</>}
            {screen === 'personal' && personal}
            {screen === 'notifications' && notifications}
            {compact && screen === 'profile' && (
              <>
                <Button variant="secondary" fullWidth onClick={() => setLogout(true)}>Log out</Button>
                <p className="ac-muted ac-version">Version 4.12.0</p>
              </>
            )}
          </div>
        </div>
      </main>
      {compact && <TabBar floating items={tabs} value="profile" onValueChange={(v) => (v === 'profile' ? go('profile') : toast({ title: 'Connect this tab to your own screen' }))} />}
      <AlertDialog
        open={logout}
        onOpenChange={setLogout}
        title="Log out?"
        message="You will need your email to sign in again."
        actions={[{ label: 'Cancel', role: 'cancel' }, { label: 'Log out', role: 'destructive', onSelect: () => { setLogout(false); toast({ title: 'Logged out' }); } }]}
      />
    </div>
  );
}
