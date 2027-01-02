import { useState, type FormEvent } from 'react';
import { AlertDialog, Avatar, Badge, Button, Checkbox, Dialog, DialogClose, EmptyState, Input, Menu, Progress, RadioGroup, Select, Tabs, Textarea, useToast, MoreIcon } from '../../../src';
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
  const [emails, setEmails] = useState('');
  const [inviteRole, setInviteRole] = useState<Role>('member');
  const [inviteTeams, setInviteTeams] = useState(['Mobile']);
  const [tried, setTried] = useState(false);

  const used = members.length + invites.filter((i) => !i.expired).length;
  const left = Math.max(0, seats - used);
  const admins = members.filter((m) => m.role === 'admin').length;
  const q = query.trim().toLowerCase();
  const shown = members.filter((m) => (role === 'all' || m.role === role) && `${m.name} ${m.email}`.toLowerCase().includes(q));
  const pending = invites.filter((i) => (role === 'all' || i.role === role) && i.email.toLowerCase().includes(q));

  // Validate every address before anything is sent.
  const typed = [...new Set(emails.split(/[\s,;]+/).map((e) => e.trim().toLowerCase()).filter(Boolean))];
  const invalid = typed.filter((e) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
  const existing = typed.filter((e) => members.some((m) => m.email === e) || invites.some((i) => i.email === e && !i.expired));
  const error = invalid.length ? `Check these addresses: ${invalid.join(', ')}`
    : existing.length ? `Already in the workspace or invited: ${existing.join(', ')}`
    : typed.length > left ? `${typed.length} invitations need ${typed.length} seats. ${left} left.`
    : !typed.length ? 'Enter at least one email address.' : undefined;

  const send = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (error) return;
    setInvites([...typed.map((email) => ({ email, role: inviteRole, sent: 'just now' })), ...invites.filter((i) => !typed.includes(i.email))]);
    setInviting(false); setEmails(''); setTried(false); setTab('pending'); setQuery(''); setRole('all');
    toast({ title: typed.length === 1 ? `Invitation sent to ${typed[0]}` : `${typed.length} invitations sent`, variant: 'success' });
  };
  const copyLink = () => { navigator.clipboard?.writeText('https://app.wayfare.dev/join/q7hd2k'); toast({ title: 'Invite link copied', description: 'Anyone with this link can join. Share it only inside your company.' }); };
  const clear = <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setRole('all'); }}>Clear search and filter</Button>;

  return (
    <div className="mb">
      <main className="mb-page">
        <header className="mb-head">
          <div><h1>Members</h1><p className="mb-muted">Manage who can access Wayfare Labs and what they can do.</p></div>
          <Button onClick={() => setInviting(true)}>Invite people</Button>
        </header>
        <div className="mb-seats">
          <Progress label={`${used} of ${seats} seats used`} showValue={false} value={used} max={seats} tone={left === 0 ? 'warning' : 'default'} size="sm" />
          <p className="mb-muted">{left === 0 ? 'All seats are taken. Add seats or remove someone to invite more.' : `${left} of ${seats} seats left. Pending invitations hold a seat.`}</p>
        </div>
        <div className="mb-toolbar">
          <div className="mb-search"><Input label="Search" type="search" placeholder="Name or email" value={query} onValueChange={setQuery} /></div>
          <Select label="Role" value={role} onValueChange={(v) => setRole(v ?? 'all')} options={[{ value: 'all', label: 'All roles' }, ...roles.map(({ value, label }) => ({ value, label }))]} />
        </div>
        <Tabs
          aria-label="Members and invitations"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'members', label: 'Members', count: members.length, content: shown.length ? (
              <ul className="mb-list">
                {shown.map((m) => {
                  const onlyAdmin = m.role === 'admin' && admins === 1;
                  return (
                    <li key={m.email} className="mb-row">
                      <Avatar name={m.name} />
                      <div className="mb-who"><strong>{m.name}{m.email === you && <span className="mb-muted"> (you)</span>}</strong><span className="mb-muted">{m.email}</span></div>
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
                    <Avatar name={i.email} />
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

      <Dialog title="Invite people" description="They get an email with a link to join. Invitations expire after 7 days." open={inviting} onOpenChange={(o) => { setInviting(o); if (!o) setTried(false); }}>
        <form className="mb-form" onSubmit={send} noValidate>
          <Textarea label="Email addresses" rows={3} placeholder="name@company.com, another@company.com" value={emails} onChange={(e) => setEmails(e.target.value)} error={tried ? error : undefined} description={typed.length ? `${typed.length} ${typed.length === 1 ? 'person' : 'people'}` : 'Separate several with commas or new lines.'} />
          <RadioGroup label="Role" options={roles} value={inviteRole} onValueChange={(v) => setInviteRole(v as Role)} />
          <fieldset className="mb-teams">
            <legend>Add to teams</legend>
            {teams.map((t) => <Checkbox key={t} label={t} checked={inviteTeams.includes(t)} onCheckedChange={(on) => setInviteTeams(on ? [...inviteTeams, t] : inviteTeams.filter((x) => x !== t))} />)}
          </fieldset>
          <div className="mb-actions">
            <Button variant="ghost" onClick={copyLink}>Copy invite link</Button>
            <span />
            <DialogClose render={<Button variant="secondary">Cancel</Button>} />
            <Button type="submit">Send invitations</Button>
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
