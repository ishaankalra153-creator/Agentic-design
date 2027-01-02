import { useState, type FormEvent } from 'react';
import { AlertDialog, Avatar, Badge, Button, Dialog, DialogClose, EmptyState, Input, LinkIcon, Menu, RadioGroup, Select, Tabs, useToast, CheckIcon, CloseIcon, MoreIcon, PlusIcon, SearchIcon } from '../../../src';
import './members.css';

export type Role = 'admin' | 'member' | 'guest';
export type Member = { email: string; name: string; role: Role; lastActive: string };
export type Invite = { email: string; role: Role; sent: string; expired?: boolean };

const roles = [
  { value: 'admin', label: 'Admin', description: 'Manages billing, security and members.' },
  { value: 'member', label: 'Member', description: 'Creates and edits work in their teams.' },
  { value: 'guest', label: 'Guest', description: 'Sees only the teams they are added to.' },
];
const teams = ['Mobile', 'Web', 'Platform'];
const you = 'priya@wayfare.dev';

const sampleMembers: Member[] = [
  { name: 'Priya Raman', email: you, role: 'admin', lastActive: 'Now' },
  { name: 'Marcus Chen', email: 'marcus@wayfare.dev', role: 'member', lastActive: '12 minutes ago' },
  { name: 'Elena Voss', email: 'elena@wayfare.dev', role: 'admin', lastActive: 'Yesterday' },
  { name: 'Tomás Ortega', email: 'tomas.ortega@wayfare.dev', role: 'member', lastActive: '3 days ago' },
  { name: 'Aisha Bello', email: 'aisha@wayfare.dev', role: 'member', lastActive: '2 hours ago' },
  { name: 'Wen Li', email: 'wen.li@northwind-agency.com', role: 'guest', lastActive: '2 weeks ago' },
];
const sampleInvites: Invite[] = [
  { email: 'sofia@wayfare.dev', role: 'member', sent: '2 days ago' },
  { email: 'jonas@wayfare.dev', role: 'member', sent: '9 days ago', expired: true },
];

export default function Members({ seats = 10 }: { seats?: number }) {
  const { toast } = useToast();
  const [members, setMembers] = useState(sampleMembers);
  const [invites, setInvites] = useState(sampleInvites);
  const [tab, setTab] = useState('members');
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('all');
  const [removing, setRemoving] = useState<Member | null>(null);
  const [confirming, setConfirming] = useState(false); // separate, so the wording holds while closing
  const [inviting, setInviting] = useState(false);
  const [chips, setChips] = useState<string[]>([]);
  const [entry, setEntry] = useState('');
  const [inviteRole, setInviteRole] = useState<Role>('member');
  const [inviteTeams, setInviteTeams] = useState(['Mobile']);
  const [tried, setTried] = useState(false);

  const used = members.length + invites.filter((i) => !i.expired).length;
  const left = Math.max(0, seats - used);
  const admins = members.filter((m) => m.role === 'admin').length;
  const q = query.trim().toLowerCase();
  const shown = members.filter((m) => (role === 'all' || m.role === role) && `${m.name} ${m.email}`.toLowerCase().includes(q));
  const pending = invites.filter((i) => (role === 'all' || i.role === role) && i.email.toLowerCase().includes(q));

  // Addresses become chips as they are typed; each one is checked on its own.
  const split = (text: string) => text.split(/[\s,;]+/).map((e) => e.trim().toLowerCase()).filter(Boolean);
  const typed = [...new Set([...chips, ...split(entry)])];
  const problem = (e: string) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) ? 'Not an email address'
    : members.some((m) => m.email === e) ? 'Already a member'
    : invites.some((i) => i.email === e && !i.expired) ? 'Already invited' : null;
  const bad = typed.filter(problem);
  const error = bad.length ? `${problem(bad[0]!)}: ${bad[0]}`
    : typed.length > left ? `${typed.length} invitations need ${typed.length} seats. ${left} left.`
    : !typed.length ? 'Enter at least one email address.' : undefined;
  const commit = (text: string) => { setChips([...new Set([...chips, ...split(text)])]); setEntry(''); };
  const closeInvite = () => { setInviting(false); setChips([]); setEntry(''); setTried(false); };

  const send = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (error) return;
    setInvites([...typed.map((email) => ({ email, role: inviteRole, sent: 'just now' })), ...invites.filter((i) => !typed.includes(i.email))]);
    closeInvite(); setTab('pending'); setQuery(''); setRole('all');
    toast({ title: typed.length === 1 ? `Invitation sent to ${typed[0]}` : `${typed.length} invitations sent`, variant: 'success' });
  };
  const copyLink = () => { navigator.clipboard?.writeText('https://app.wayfare.dev/join/q7hd2k'); toast({ title: 'Invite link copied', description: 'Anyone with this link can join. Share it only inside your company.' }); };
  const clear = <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setRole('all'); }}>Clear search and filter</Button>;

  return (
    <div className="mb">
      <header className="mb-head">
        <h1 className="ds-text-title">Members</h1>
        <span className="mb-grow" />
        <Button size="sm" iconStart={<PlusIcon />} onClick={() => setInviting(true)}>Invite people</Button>
      </header>
      <main className="mb-page">
        <div className="mb-seats">
          <p><strong>{used} of {seats}</strong> seats<span data-full={left === 0 || undefined}>{left === 0 ? 'Full' : `${left} left`}</span></p>
          <div className="mb-meter" role="meter" aria-label="Seats used" aria-valuemin={0} aria-valuemax={seats} aria-valuenow={used} aria-valuetext={`${used} of ${seats}`}>
            {Array.from({ length: seats }, (_, n) => <span key={n} data-kind={n < members.length ? 'member' : n < used ? 'invited' : 'free'} />)}
          </div>
          <p className="mb-legend" aria-hidden="true"><span data-kind="member">{members.length} joined</span><span data-kind="invited">{used - members.length} invited</span></p>
        </div>
        <div className="mb-toolbar">
          <div className="mb-search"><Input label={<span className="mb-sr">Search members</span>} type="search" iconStart={<SearchIcon />} placeholder="Search by name or email" value={query} onValueChange={setQuery} /></div>
          <div className="mb-filter"><Select label={<span className="mb-sr">Filter by role</span>} value={role} onValueChange={(v) => setRole(v ?? 'all')} options={[{ value: 'all', label: 'All roles' }, ...roles.map(({ value, label }) => ({ value, label }))]} /></div>
        </div>
        {left === 0 && <p className="mb-full" role="status">All seats are taken. Add seats or remove someone to invite more.</p>}
        <Tabs
          aria-label="Members and invitations"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'members', label: 'Members', count: members.length, content: shown.length ? (
              <ul className="mb-list">
                <li className="mb-row mb-cols" aria-hidden="true"><span className="mb-who">Name</span><span className="mb-when">Last active</span><span className="mb-role">Role</span><span className="mb-end" /></li>
                {shown.map((m) => {
                  const onlyAdmin = m.role === 'admin' && admins === 1;
                  return (
                    <li key={m.email} className="mb-row">
                      <Avatar name={m.name} size="sm" tinted />
                      <div className="mb-who"><strong>{m.name}{m.email === you && <span className="mb-you">You</span>}</strong><span className="mb-muted">{m.email}</span></div>
                      <span className="mb-when mb-muted"><span className="mb-sr">Last active </span>{m.lastActive}</span>
                      <div className="mb-role">
                        <Select size="sm" label={<span className="mb-sr">Role of {m.name}</span>} value={m.role} disabled={onlyAdmin} options={roles.map(({ value, label }) => ({ value, label }))}
                          onValueChange={(v) => {
                            if (!v || v === m.role) return;
                            const before = members;
                            setMembers(members.map((x) => (x.email === m.email ? { ...x, role: v as Role } : x)));
                            toast({ title: `${m.name} is now ${v === 'admin' ? 'an admin' : `a ${v}`}`, action: { label: 'Undo', onClick: () => setMembers(before) } });
                          }} />
                      </div>
                      <Menu align="end" trigger={<Button variant="ghost" size="sm" aria-label={`Actions for ${m.name}`}><MoreIcon /></Button>}
                        groups={[[{ label: 'Copy email', onSelect: () => { navigator.clipboard?.writeText(m.email); toast({ title: 'Email copied' }); } }], [{ label: m.email === you ? 'Leave workspace' : 'Remove from workspace', variant: 'destructive', disabled: onlyAdmin, description: onlyAdmin ? 'Make someone else an admin first' : undefined, onSelect: () => { setRemoving(m); setConfirming(true); } }]]} />
                    </li>
                  );
                })}
              </ul>
            ) : <EmptyState size="sm" title="No members match" description="Try a different name or role." actions={clear} /> },
            { value: 'pending', label: 'Pending invitations', count: invites.length, content: pending.length ? (
              <ul className="mb-list">
                {pending.map((i) => (
                  <li key={i.email} className="mb-row">
                    <Avatar name={i.email} size="sm" tinted />
                    <div className="mb-who"><strong>{i.email}</strong><span className="mb-muted">{roles.find((r) => r.value === i.role)!.label}, sent {i.sent}</span></div>
                    {i.expired ? <Badge variant="warning" size="sm">Expired</Badge> : <Badge size="sm">Invited</Badge>}
                    <Button variant="secondary" size="sm" onClick={() => { setInvites(invites.map((x) => (x.email === i.email ? { ...x, sent: 'just now', expired: false } : x))); toast({ title: `Invitation resent to ${i.email}` }); }}>Resend</Button>
                    <Button variant="ghost" size="sm" aria-label={`Revoke invitation for ${i.email}`} onClick={() => { const before = invites; setInvites(invites.filter((x) => x !== i)); toast({ title: 'Invitation revoked', action: { label: 'Undo', onClick: () => setInvites(before) } }); }}>Revoke</Button>
                  </li>
                ))}
              </ul>
            ) : <EmptyState size="sm" title={invites.length ? 'No invitations match' : 'No pending invitations'} description={invites.length ? 'Try a different address or role.' : 'People you invite appear here until they join.'} actions={invites.length ? clear : <Button size="sm" onClick={() => setInviting(true)}>Invite people</Button>} /> },
          ]}
        />
      </main>

      <Dialog title="Invite people" description="They get an email with a link to join. It expires after 7 days." open={inviting} onOpenChange={(o) => (o ? setInviting(true) : closeInvite())}>
        <form className="mb-form" onSubmit={send} noValidate>
          <div className="mb-field">
            <label className="ds-text-label-sm" htmlFor="mb-emails">Email addresses</label>
            <div className="mb-chips" data-invalid={(tried && error) || bad.some((e) => chips.includes(e)) || undefined}>
              {chips.map((e) => (
                <span key={e} className="mb-chip" data-bad={problem(e) ? true : undefined} title={problem(e) ?? undefined}>
                  {e}
                  <button type="button" className="ds-focusable" aria-label={`Remove ${e}`} onClick={() => setChips(chips.filter((x) => x !== e))}><CloseIcon /></button>
                </span>
              ))}
              <input
                id="mb-emails" type="email" autoComplete="off" autoFocus
                placeholder={chips.length ? 'Add another' : 'name@company.com'}
                aria-describedby="mb-emails-note"
                value={entry}
                onChange={(e) => (/[\s,;]/.test(e.target.value) ? commit(e.target.value) : setEntry(e.target.value))}
                onPaste={(e) => { e.preventDefault(); commit(entry + e.clipboardData.getData('text')); }}
                onBlur={() => entry && commit(entry)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && entry.trim()) { e.preventDefault(); commit(entry); }
                  if (e.key === 'Backspace' && !entry && chips.length) setChips(chips.slice(0, -1));
                }}
              />
            </div>
            <p id="mb-emails-note" className="mb-note" data-error={(tried && error) || bad.some((e) => chips.includes(e)) ? true : undefined} aria-live="polite">
              {(tried && error) || bad.some((e) => chips.includes(e)) ? error : typed.length ? `${typed.length} ${typed.length === 1 ? 'person' : 'people'}, ${left} ${left === 1 ? 'seat' : 'seats'} available` : 'Press Enter or comma to add another. You can paste a list.'}
            </p>
          </div>
          <RadioGroup label="Role" variant="card" options={roles} value={inviteRole} onValueChange={(v) => setInviteRole(v as Role)} />
          <fieldset className="mb-teams">
            <legend className="ds-text-label-sm">Add to teams</legend>
            {teams.map((t) => {
              const on = inviteTeams.includes(t);
              return <button key={t} type="button" className="mb-team ds-focusable" aria-pressed={on} onClick={() => setInviteTeams(on ? inviteTeams.filter((x) => x !== t) : [...inviteTeams, t])}>{on && <CheckIcon />}{t}</button>;
            })}
          </fieldset>
          <div className="mb-actions">
            <Button variant="ghost" size="sm" iconStart={<LinkIcon />} onClick={copyLink}>Copy invite link</Button>
            <span className="mb-grow" />
            <DialogClose render={<Button variant="secondary" size="sm">Cancel</Button>} />
            <Button type="submit" size="sm">{typed.length > 1 ? `Send ${typed.length} invitations` : 'Send invitation'}</Button>
          </div>
        </form>
      </Dialog>

      <AlertDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={removing?.email === you ? 'Leave Wayfare Labs?' : `Remove ${removing?.name}?`}
        message={removing?.email === you ? 'You lose access immediately. An admin has to invite you again.' : 'They lose access immediately. Their issues and comments stay in the workspace.'}
        actions={[{ label: 'Cancel', role: 'cancel' }, { label: removing?.email === you ? 'Leave' : 'Remove', role: 'destructive', onSelect: () => { setMembers(members.filter((m) => m.email !== removing?.email)); toast({ title: `${removing?.name} removed` }); setConfirming(false); } }]}
      />
    </div>
  );
}
