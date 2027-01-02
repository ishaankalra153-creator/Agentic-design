import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertDialog, Avatar, Badge, Button, Dialog, DialogClose, Input, Select, Switch, useToast, ArrowBackIcon, BackIcon } from '../../../src';
import './settings.css';

const pages = [
  { id: 'preferences', label: 'Preferences', intro: 'Changes save as you make them.' },
  { id: 'profile', label: 'Profile', intro: 'How you appear to your teammates.' },
  { id: 'notifications', label: 'Notifications', intro: 'Choose what is worth interrupting you.' },
  { id: 'security', label: 'Security', intro: 'Devices signed in to your account.' },
] as const;
type PageId = (typeof pages)[number]['id'];

const savedProfile = { name: 'Priya Raman', username: 'priya', email: 'priya@wayfare.dev' };
const taken = ['marcus', 'elena', 'admin'];

function Row({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="st-row">
      <div><p className="st-row-title">{title}</p><p className="st-muted">{hint}</p></div>
      <div className="st-control">{children}</div>
    </div>
  );
}
const hidden = (text: string) => <span className="st-sr">{text}</span>;

export default function Settings() {
  const { toast } = useToast();
  const [page, setPage] = useState<PageId>('preferences');
  const [menuOpen, setMenuOpen] = useState(false); // narrow screens: list first, then detail
  const [prefs, setPrefs] = useState({ home: 'my-issues', week: 'monday', theme: 'system', fullNames: true, pointer: false });
  const [notify, setNotify] = useState({ assigned: true, mentions: true, status: false, digest: true });
  const [saved, setSaved] = useState(savedProfile);
  const [profile, setProfile] = useState(savedProfile);
  const [saving, setSaving] = useState(false);
  const [leaving, setLeaving] = useState<PageId | 'list' | null>(null);
  const [sessions, setSessions] = useState([
    { id: 1, device: 'Chrome on macOS', place: 'Bengaluru, India', when: 'Active now', current: true },
    { id: 2, device: 'Wayfare for iOS', place: 'Bengaluru, India', when: '3 hours ago', current: false },
    { id: 3, device: 'Firefox on Windows', place: 'Lisbon, Portugal', when: '12 days ago', current: false },
  ]);
  const [deleting, setDeleting] = useState(false);
  const [confirmation, setConfirmation] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);

  const dirty = JSON.stringify(profile) !== JSON.stringify(saved);
  const nameError = !profile.name.trim() ? 'Enter your name.' : undefined;
  const userError = !/^[a-z0-9_.-]{3,}$/.test(profile.username) ? 'Use at least 3 lowercase letters, numbers, dots or dashes.' : taken.includes(profile.username) ? 'That username is taken.' : undefined;
  const emailError = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(profile.email) ? 'Enter a complete email address.' : undefined;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener('beforeunload', warn);
    return () => removeEventListener('beforeunload', warn);
  }, [dirty]);

  const go = (next: PageId | 'list') => {
    if (next === 'list') setMenuOpen(true);
    else { setPage(next); setMenuOpen(false); requestAnimationFrame(() => heading.current?.focus()); }
  };
  const request = (next: PageId | 'list') => (dirty && next !== page ? setLeaving(next) : go(next));
  const pref = <K extends keyof typeof prefs>(key: K, value: (typeof prefs)[K]) => { setPrefs({ ...prefs, [key]: value }); toast({ title: 'Preference saved', timeout: 1500 }); };
  const save = (e: FormEvent) => {
    e.preventDefault();
    if (nameError || userError || emailError) return;
    setSaving(true);
    setTimeout(() => { setSaved(profile); setSaving(false); toast({ title: 'Profile updated', variant: 'success' }); }, 700);
  };
  const current = pages.find((p) => p.id === page)!;

  return (
    <div className="st" data-menu={menuOpen || undefined} data-pointer={prefs.pointer || undefined}>
      <nav className="st-nav" aria-label="Settings">
        <a className="st-back-app ds-focusable" href="#app"><ArrowBackIcon />Back to app</a>
        <p className="st-nav-title">Account</p>
        <ul>
          {pages.map((p) => (
            <li key={p.id}><button type="button" className="st-nav-item ds-focusable" aria-current={p.id === page ? 'page' : undefined} onClick={() => request(p.id)}>{p.label}</button></li>
          ))}
        </ul>
      </nav>
      <main className="st-main">
        <div className="st-page">
          <Button variant="ghost" size="sm" className="st-back" iconStart={<BackIcon />} onClick={() => request('list')}>Settings</Button>
          <header>
            <h1 ref={heading} tabIndex={-1}>{current.label}</h1>
            <p className="st-muted">{current.intro}</p>
          </header>

          {page === 'preferences' && (
            <>
              <section aria-labelledby="st-general">
                <h2 id="st-general">General</h2>
                <div className="st-card">
                  <Row title="Default home view" hint="Opens when you start the app"><Select size="sm" label={hidden('Default home view')} value={prefs.home} onValueChange={(v) => v && pref('home', v)} options={[{ value: 'my-issues', label: 'My issues' }, { value: 'inbox', label: 'Inbox' }, { value: 'active', label: 'Active issues' }]} /></Row>
                  <Row title="First day of the week" hint="Used in date pickers"><Select size="sm" label={hidden('First day of the week')} value={prefs.week} onValueChange={(v) => v && pref('week', v)} options={[{ value: 'monday', label: 'Monday' }, { value: 'sunday', label: 'Sunday' }]} /></Row>
                  <Row title="Display full names" hint="Instead of usernames"><Switch label={hidden('Display full names')} checked={prefs.fullNames} onCheckedChange={(v) => pref('fullNames', v)} /></Row>
                </div>
              </section>
              <section aria-labelledby="st-look">
                <h2 id="st-look">Interface and theme</h2>
                <div className="st-card">
                  <Row title="Theme" hint="System follows your device"><Select size="sm" label={hidden('Theme')} value={prefs.theme} onValueChange={(v) => { if (!v) return; pref('theme', v); document.documentElement.dataset.theme = v === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : v; }} options={[{ value: 'system', label: 'System' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} /></Row>
                  <Row title="Use pointer cursors" hint="Show a hand over anything you can click"><Switch label={hidden('Use pointer cursors')} checked={prefs.pointer} onCheckedChange={(v) => pref('pointer', v)} /></Row>
                </div>
              </section>
            </>
          )}

          {page === 'profile' && (
            <form onSubmit={save} noValidate className="st-form">
              <div className="st-card">
                <Row title="Profile picture" hint="Shown next to your comments"><Avatar name={profile.name || '?'} size="xl" tinted /></Row>
                <div className="st-fields">
                  <Input label="Full name" autoComplete="name" value={profile.name} onValueChange={(v) => setProfile({ ...profile, name: v })} error={nameError} />
                  <Input label="Username" autoComplete="username" autoCapitalize="none" prefix="@" value={profile.username} onValueChange={(v) => setProfile({ ...profile, username: v.toLowerCase() })} error={userError} />
                  <Input label="Email" type="email" autoComplete="email" value={profile.email} onValueChange={(v) => setProfile({ ...profile, email: v })} error={emailError} description={profile.email !== saved.email && !emailError ? 'We will send a link to confirm the new address.' : undefined} />
                </div>
              </div>
              {dirty && (
                <div className="st-save" role="status">
                  <span>Unsaved changes</span>
                  <Button variant="ghost" size="sm" onClick={() => setProfile(saved)}>Discard</Button>
                  <Button type="submit" size="sm" loading={saving} disabled={!!(nameError || userError || emailError)}>Save changes</Button>
                </div>
              )}
              <section aria-labelledby="st-danger">
                <h2 id="st-danger">Danger zone</h2>
                <div className="st-card">
                  <Row title="Delete account" hint="Removes your profile and personal data"><Button variant="secondary" size="sm" onClick={() => setDeleting(true)}>Delete account</Button></Row>
                </div>
              </section>
            </form>
          )}

          {page === 'notifications' && (
            <div className="st-card">
              {([['assigned', 'Assigned to you', 'When someone gives you an issue'], ['mentions', 'Mentions', 'When someone writes @you'], ['status', 'Status changes', 'On issues you subscribe to'], ['digest', 'Weekly digest', 'A summary every Monday morning']] as const).map(([key, title, hint]) => (
                <Row key={key} title={title} hint={hint}><Switch label={hidden(title)} checked={notify[key]} onCheckedChange={(v) => { setNotify({ ...notify, [key]: v }); toast({ title: 'Preference saved', timeout: 1500 }); }} /></Row>
              ))}
            </div>
          )}

          {page === 'security' && (
            <section aria-labelledby="st-sessions">
              <div className="st-section-head">
                <h2 id="st-sessions">Sessions</h2>
                {sessions.length > 1 && <Button variant="ghost" size="sm" onClick={() => { setSessions(sessions.filter((s) => s.current)); toast({ title: 'Signed out of all other devices' }); }}>Sign out all others</Button>}
              </div>
              <div className="st-card">
                {sessions.map((s) => (
                  <Row key={s.id} title={s.device} hint={`${s.place} · ${s.when}`}>
                    {s.current ? <Badge variant="success" dot>This device</Badge> : <Button variant="secondary" size="sm" aria-label={`Sign out ${s.device}`} onClick={() => { setSessions(sessions.filter((x) => x.id !== s.id)); toast({ title: `Signed out of ${s.device}` }); }}>Sign out</Button>}
                  </Row>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <AlertDialog
        open={leaving !== null}
        onOpenChange={(o) => { if (!o) setLeaving(null); }}
        title="Leave without saving?"
        message="Your profile changes will be lost."
        actions={[{ label: 'Keep editing', role: 'cancel' }, { label: 'Discard changes', role: 'destructive', onSelect: () => { setProfile(saved); if (leaving) go(leaving); setLeaving(null); } }]}
      />
      <Dialog
        size="sm"
        title="Delete your account?"
        description="This cannot be undone. Issues and comments you wrote stay in the workspace."
        open={deleting}
        onOpenChange={(o) => { setDeleting(o); setConfirmation(''); }}
        footer={<><DialogClose render={<Button variant="secondary">Cancel</Button>} /><Button variant="destructive" disabled={confirmation !== saved.email} onClick={() => { setDeleting(false); toast({ title: 'Check your email to finish deleting your account' }); }}>Delete account</Button></>}
      >
        <Input label={`Type ${saved.email} to confirm`} autoComplete="off" autoCapitalize="none" value={confirmation} onValueChange={setConfirmation} />
      </Dialog>
    </div>
  );
}
