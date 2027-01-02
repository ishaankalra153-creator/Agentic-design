/**
 * Information layout.
 * Desktop: narrative in the middle, editable properties in a side column.
 * Phone: properties collapse into rows under the title, edited in a sheet.
 */
import { useState } from 'react';
import { Avatar, AvatarGroup, Badge, Breadcrumb, Button, Card, CalendarIcon, Checkbox, DatePicker, Dialog, ExternalIcon, FileIcon, GridIcon, LinkIcon, ListGroup, ListRow, RadioGroup, Select, Tabs, Textarea, TopBar, useCompact, useToast } from '../../../src';
import './project-detail.css';

type Health = 'on-track' | 'at-risk' | 'off-track';
const health = { 'on-track': { label: 'On track', variant: 'success' }, 'at-risk': { label: 'At risk', variant: 'warning' }, 'off-track': { label: 'Off track', variant: 'destructive' } } as const;
const people = ['Priya Raman', 'Marcus Chen', 'Tomás Ortega', 'Aisha Bello'];
const options = (values: string[]) => values.map((v) => ({ value: v, label: v }));
const resourcesList = [
  { title: 'Offline states, final designs', kind: 'Design file', by: 'Aisha Bello', icon: <GridIcon /> },
  { title: 'Sync and conflict handling', kind: 'Spec', by: 'Tomás Ortega', icon: <FileIcon /> },
  { title: 'Beta crash and sync dashboard', kind: 'Dashboard', by: 'Marcus Chen', icon: <LinkIcon /> },
];
const initialMilestones = [
  { name: 'Design sign-off', due: '12 Dec', tasks: ['Offline states', 'Conflict copy'], done: ['Offline states', 'Conflict copy'] },
  { name: 'Private beta', due: '23 Jan', tasks: ['Cache boarding passes', 'Sync on reconnect', 'Conflict screen'], done: ['Cache boarding passes'] },
  { name: 'General release', due: '27 Feb', tasks: ['Rollout plan', 'Help centre article'], done: [] as string[] },
];

export default function ProjectDetail() {
  const compact = useCompact();
  const { toast } = useToast();
  const [properties, setProperties] = useState({ status: 'In progress', priority: 'High', lead: 'Priya Raman' });
  const [target, setTarget] = useState<Date | null>(new Date(2027, 1, 27));
  const [milestones, setMilestones] = useState(initialMilestones);
  const [updates, setUpdates] = useState([{ author: 'Priya Raman', when: '22 Dec', health: 'on-track' as Health, text: 'Designs are signed off and boarding passes now cache on device.' }]);
  const [editing, setEditing] = useState(false);
  const [posting, setPosting] = useState(false);
  const [text, setText] = useState('');
  const [state, setState] = useState<Health>('on-track');

  const all = milestones.flatMap((m) => m.tasks).length;
  const done = milestones.flatMap((m) => m.done).length;
  const latest = updates[0]!;
  const toggle = (name: string, task: string) => setMilestones(milestones.map((m) => (m.name === name ? { ...m, done: m.done.includes(task) ? m.done.filter((t) => t !== task) : [...m.done, task] } : m)));
  const set = (key: keyof typeof properties, value: string | null) => { if (!value) return; setProperties({ ...properties, [key]: value }); toast({ title: 'Project updated', timeout: 2000 }); };
  const post = () => {
    setUpdates([{ author: 'Priya Raman', when: 'Just now', health: state, text: text.trim() }, ...updates]);
    setPosting(false);
    setText('');
    toast({ title: 'Update posted', variant: 'success' });
  };

  const form = (
    <div className="pj-fields">
      <Select size="sm" label="Status" value={properties.status} onValueChange={(v) => set('status', v)} options={options(['Planned', 'In progress', 'Paused', 'Completed'])} />
      <Select size="sm" label="Priority" value={properties.priority} onValueChange={(v) => set('priority', v)} options={options(['Urgent', 'High', 'Medium', 'Low'])} />
      <Select size="sm" label="Lead" value={properties.lead} onValueChange={(v) => set('lead', v)} options={options(people)} />
      <DatePicker label="Target date" value={target} onValueChange={setTarget} />
      {compact && <div><span className="pj-muted">Members</span><AvatarGroup label="Members" people={people.map((name) => ({ name }))} /></div>}
    </div>
  );

  const card = (u: (typeof updates)[number], i: number) => (
    <Card key={i} className="pj-update">
      <div><Avatar name={u.author} size="sm" tinted /><strong>{u.author}</strong><span className="pj-muted">{u.when}</span><span className="pj-grow" /><Badge size="sm" dot variant={health[u.health].variant}>{health[u.health].label}</Badge></div>
      <p>{u.text}</p>
    </Card>
  );
  const current = milestones.find((m) => m.done.length < m.tasks.length);
  const daysLeft = target ? Math.ceil((target.getTime() - new Date(2027, 0, 2).getTime()) / 864e5) : null;

  const summary = (
    <section className="pj-summary" aria-label="Progress">
      <dl className="pj-facts">
        <div><dt>Health</dt><dd><Badge size="sm" dot variant={health[latest.health].variant}>{health[latest.health].label}</Badge></dd></div>
        <div><dt>Progress</dt><dd>{Math.round((done / all) * 100)}%<span className="pj-muted">{done} of {all} tasks</span></dd></div>
        <div><dt>Target</dt><dd>{target ? target.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'No date'}{daysLeft !== null && <span className="pj-muted">{daysLeft} days left</span>}</dd></div>
      </dl>
      {/* One segment per milestone, as wide as its share of the work. */}
      <div className="pj-track" aria-hidden="true">
        {milestones.map((m) => <span key={m.name} style={{ flexGrow: m.tasks.length }}><i style={{ inlineSize: `${(m.done.length / m.tasks.length) * 100}%` }} /></span>)}
      </div>
    </section>
  );

  const overview = (
    <div className="pj-panel">
      <section aria-labelledby="pj-latest">
        <div className="pj-section-head"><h2 id="pj-latest">Latest update</h2><span className="pj-muted">{updates.length} in total</span></div>
        {card(latest, 0)}
      </section>
      <section aria-labelledby="pj-about"><h2 id="pj-about">About</h2><p className="pj-prose">Travellers lose their boarding pass when the signal drops at the gate. This project keeps trips, passes and addresses available offline, and syncs changes when the phone reconnects.</p></section>
      <section aria-labelledby="pj-milestones">
        <h2 id="pj-milestones">Milestones</h2>
        <ol className="pj-milestones">
          {milestones.map((m) => {
            const state = m.done.length === m.tasks.length ? 'done' : m === current ? 'current' : 'next';
            return (
              <li key={m.name} data-state={state}>
                <header>
                  <h3>{m.name}</h3>
                  <Badge size="sm" variant={state === 'done' ? 'success' : state === 'current' ? 'info' : 'neutral'}>{state === 'done' ? 'Done' : state === 'current' ? 'In progress' : 'Up next'}</Badge>
                  <span className="pj-grow" />
                  <span className="pj-due pj-muted"><CalendarIcon />{m.due}</span>
                  <span className="pj-count pj-muted">{m.done.length}/{m.tasks.length}</span>
                </header>
                <ul className="pj-tasks">
                  {m.tasks.map((t) => <li key={t}><Checkbox label={t} checked={m.done.includes(t)} onCheckedChange={() => toggle(m.name, t)} /></li>)}
                </ul>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
  const feed = <div className="pj-panel">{updates.map(card)}</div>;
  const resources = (
    <div className="pj-panel">
      <ListGroup>
        {resourcesList.map((r) => <ListRow key={r.title} leading={r.icon} title={r.title} subtitle={`${r.kind} · added by ${r.by}`} trailing={<ExternalIcon />} onPress={() => toast({ title: `Opens ${r.title}`, timeout: 2000 })} />)}
      </ListGroup>
      <div><Button variant="secondary" size="sm" iconStart={<LinkIcon />} onClick={() => toast({ title: 'Connect to your link picker' })}>Add a link</Button></div>
    </div>
  );

  return (
    <div className="pj">
      {compact && <TopBar title="Offline trips" backLabel="Projects" onBack={() => toast({ title: 'Back to projects' })} />}
      {!compact && (
        <header className="pj-top">
          <Breadcrumb items={[{ label: 'Mobile', href: '#mobile' }, { label: 'Projects', href: '#projects' }, { label: 'Offline trips' }]} />
          <span className="pj-grow" />
          <Button size="sm" onClick={() => setPosting(true)}>Post update</Button>
        </header>
      )}
      <div className="pj-layout">
        <main className="pj-main" tabIndex={0}>
          <div className="pj-inner">
            <header className="pj-head">
              <span className="pj-icon" aria-hidden="true"><GridIcon /></span>
              <div><h1>Offline trips</h1><p className="pj-muted">Your trip, even with no signal.</p></div>
            </header>
            {summary}
            {compact && (
              <ListGroup>
                <ListRow title="Status" trailing={properties.status} />
                <ListRow title="Lead" trailing={properties.lead} />
                <ListRow title="Edit properties" onPress={() => setEditing(true)} />
              </ListGroup>
            )}
            <Tabs aria-label="Project" items={[
              { value: 'overview', label: 'Overview', content: overview },
              { value: 'updates', label: 'Updates', count: updates.length, content: feed },
              { value: 'resources', label: 'Resources', content: resources },
            ]} />
          </div>
        </main>
        {!compact && (
          <aside className="pj-side" aria-label="Properties">
            <h2>Properties</h2>{form}
            <h2 className="pj-side-more">Team</h2>
            <ul className="pj-team">{people.map((name) => <li key={name}><Avatar name={name} size="sm" tinted />{name}{name === properties.lead && <Badge size="sm">Lead</Badge>}</li>)}</ul>
          </aside>
        )}
      </div>
      {compact && <footer className="pj-bar"><Button fullWidth size="lg" onClick={() => setPosting(true)}>Post update</Button></footer>}

      <Dialog size="sm" open={editing} onOpenChange={setEditing} title="Properties">{form}</Dialog>
      <Dialog open={posting} onOpenChange={setPosting} title="Post an update" description="Everyone following the project is notified." footer={<Button disabled={!text.trim()} onClick={post}>Post update</Button>}>
        <div className="pj-fields">
          <RadioGroup label="Health" orientation="horizontal" value={state} onValueChange={(v) => setState(v as Health)} options={Object.entries(health).map(([value, h]) => ({ value, label: h.label }))} />
          <Textarea label="What changed?" rows={4} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      </Dialog>
    </div>
  );
}
