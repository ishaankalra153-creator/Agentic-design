/**
 * Information layout.
 * Desktop: narrative in the middle, editable properties in a side column.
 * Phone: properties collapse into rows under the title, edited in a sheet.
 */
import { useState } from 'react';
import { Accordion, Avatar, AvatarGroup, Badge, Breadcrumb, Button, Card, CheckIcon, DatePicker, Dialog, EmptyState, ListGroup, ListRow, Progress, RadioGroup, Select, Tabs, Textarea, TopBar, useCompact, useToast } from '../../../src';
import './project-detail.css';

type Health = 'on-track' | 'at-risk' | 'off-track';
const health = { 'on-track': { label: 'On track', variant: 'success' }, 'at-risk': { label: 'At risk', variant: 'warning' }, 'off-track': { label: 'Off track', variant: 'destructive' } } as const;
const people = ['Priya Raman', 'Marcus Chen', 'Tomás Ortega', 'Aisha Bello'];
const options = (values: string[]) => values.map((v) => ({ value: v, label: v }));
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
  const date = target?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) ?? 'No date';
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
      <div><span className="pj-muted">Members</span><AvatarGroup label="Members" people={people.map((name) => ({ name }))} /></div>
    </div>
  );

  const card = (u: (typeof updates)[number], i: number) => (
    <Card key={i} className="pj-update">
      <div><Avatar name={u.author} size="sm" /><strong>{u.author}</strong><span className="pj-muted">{u.when}</span><Badge size="sm" dot variant={health[u.health].variant}>{health[u.health].label}</Badge></div>
      <p>{u.text}</p>
    </Card>
  );

  const overview = (
    <div className="pj-panel">
      <section aria-label="Latest update"><h2>Latest update</h2>{card(latest, 0)}</section>
      <section><h2>About</h2><p>Travellers lose their boarding pass when the signal drops at the gate. This project keeps trips, passes and addresses available offline, and syncs changes when the phone reconnects.</p></section>
      <section>
        <h2>Milestones</h2>
        <Progress label={`${done} of ${all} tasks done`} value={done} max={all} />
        <Accordion multiple defaultValue={['Private beta']} items={milestones.map((m) => ({
          value: m.name,
          title: m.name,
          meta: m.done.length === m.tasks.length ? 'Done' : `${m.done.length}/${m.tasks.length} · ${m.due}`,
          content: (
            <ul className="pj-tasks">
              {m.tasks.map((t) => (
                <li key={t}><button type="button" className="ds-focusable" aria-pressed={m.done.includes(t)} onClick={() => toggle(m.name, t)}><span aria-hidden="true">{m.done.includes(t) && <CheckIcon />}</span>{t}</button></li>
              ))}
            </ul>
          ),
        }))} />
      </section>
    </div>
  );
  const feed = <div className="pj-panel">{updates.map(card)}</div>;
  const resources = <div className="pj-panel"><EmptyState title="No resources yet" description="Link the design file, the spec or a dashboard." actions={<Button variant="secondary" onClick={() => toast({ title: 'Connect to your link picker' })}>Add a link</Button>} /></div>;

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
              <div><h1>Offline trips</h1><p className="pj-muted">Your trip, even with no signal.</p></div>
            </header>
            <dl className="pj-facts">
              <div><dt>Health</dt><dd><Badge size="sm" dot variant={health[latest.health].variant}>{health[latest.health].label}</Badge></dd></div>
              <div><dt>Progress</dt><dd>{Math.round((done / all) * 100)}%</dd></div>
              <div><dt>Target</dt><dd>{date}</dd></div>
            </dl>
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
        {!compact && <aside className="pj-side" aria-label="Properties"><h2>Properties</h2>{form}</aside>}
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
