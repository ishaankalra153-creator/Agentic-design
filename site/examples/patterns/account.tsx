import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertDialog, Avatar, Button, Input, ListGroup, ListRow, Switch, TabBar, TopBar, useToast, SearchIcon, HeartIcon, SuitcaseIcon, UserIcon } from '../../../src';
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

  return (
    <div className="ac">
      {screen === 'profile'
        ? <TopBar largeTitle title="Profile" />
        : <TopBar title={screen === 'personal' ? 'Personal info' : 'Notifications'} backLabel="Profile" onBack={() => go('profile')} />}
      <main className="ac-scroll" ref={main} tabIndex={-1}>
        {screen === 'profile' && (
          <>
            <h1 className="ac-sr">Your account</h1>
            <a className="ac-card ds-focusable" href="#public-profile">
              <Avatar name={info.name} size="xl" tinted />
              <strong>{info.preferred || info.name.split(' ')[0]}</strong>
              <span className="ac-muted">Guest since 2022 · 11 trips</span>
            </a>
            <ListGroup header="Account settings">
              <ListRow title="Personal information" onPress={() => go('personal')} />
              <ListRow title="Notifications" onPress={() => go('notifications')} />
              <ListRow title="Payments and payouts" onPress={() => toast({ title: 'Connect this row to your payments screen' })} />
            </ListGroup>
            <ListGroup header="Support">
              <ListRow title="Get help" onPress={() => toast({ title: 'Connect this row to your help centre' })} />
              <ListRow title="Terms and privacy" onPress={() => toast({ title: 'Connect this row to your legal pages' })} />
            </ListGroup>
            <Button variant="secondary" fullWidth onClick={() => setLogout(true)}>Log out</Button>
            <p className="ac-muted ac-version">Version 4.12.0</p>
          </>
        )}

        {screen !== 'profile' && <h1 className="ac-sr">{screen === 'personal' ? 'Personal information' : 'Notification settings'}</h1>}
        {screen === 'personal' && (
          <ul className="ac-fields">
            {fields.map((f) => (
              <li key={f.key}>
                <div className="ac-field-head">
                  <div><h2>{f.label}</h2>{editing !== f.key && <p className="ac-muted">{info[f.key] || 'Not provided'}</p>}</div>
                  <button type="button" className="ac-edit ds-focusable" disabled={!!editing && editing !== f.key} aria-label={`${editing === f.key ? 'Cancel editing' : info[f.key] ? 'Edit' : 'Add'} ${f.label.toLowerCase()}`} onClick={() => { setError(undefined); setDraft(info[f.key]); setEditing(editing === f.key ? null : f.key); }}>
                    {editing === f.key ? 'Cancel' : info[f.key] ? 'Edit' : 'Add'}
                  </button>
                </div>
                {editing === f.key && (
                  <form onSubmit={save} noValidate>
                    <Input autoFocus label={f.label} type={f.type} autoComplete={f.autoComplete} enterKeyHint="done" description={f.hint} error={error} value={draft} onValueChange={(v) => { setDraft(v); setError(undefined); }} />
                    <Button type="submit">Save</Button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}

        {screen === 'notifications' && (
          <div className="ac-switches">
            {([['messages', 'Messages', 'From hosts and guests'], ['reminders', 'Trip reminders', 'Check-in times and directions'], ['offers', 'Offers', 'Occasional deals and ideas']] as const).map(([key, label, hint]) => (
              <Switch key={key} side="end" label={label} description={hint} checked={notify[key]} onCheckedChange={(v) => setNotify({ ...notify, [key]: v })} />
            ))}
          </div>
        )}
      </main>
      <TabBar floating items={tabs} value="profile" onValueChange={(v) => (v === 'profile' ? go('profile') : toast({ title: 'Connect this tab to your own screen' }))} />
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
