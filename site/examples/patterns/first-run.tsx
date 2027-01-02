/**
 * Empty states that lead somewhere: from a blank workspace to a first project.
 * Desktop: sidebar, a centred starting point and a setup checklist.
 * Phone: the same steps stacked, with tabs and a floating create button.
 */
import { useState, type FormEvent } from 'react';
import { Alert, Avatar, Button, Card, CheckIcon, Dialog, EmptyState, Fab, FolderIcon, HomeIcon, InboxIcon, Input, PlusIcon, Progress, RadioGroup, TabBar, UserIcon, useCompact, useToast } from '../../../src';
import './first-run.css';

type Project = { name: string; template: string };
const templates = [
  { value: 'blank', label: 'Blank', description: 'Start with nothing and add your own.' },
  { value: 'launch', label: 'Product launch', description: 'Milestones for design, beta and release.' },
  { value: 'bugs', label: 'Bug triage', description: 'A queue with priorities and owners.' },
];
const sections = [
  { value: 'projects', label: 'Projects', icon: <FolderIcon />, empty: 'No projects yet', why: 'A project groups the work towards one outcome, with a target date.' },
  { value: 'home', label: 'My work', icon: <HomeIcon />, empty: 'Nothing assigned to you', why: 'Issues assigned to you appear here, most urgent first.' },
  { value: 'inbox', label: 'Inbox', icon: <InboxIcon />, empty: 'You are all caught up', why: 'Mentions and status changes arrive here.' },
  { value: 'team', label: 'Team', icon: <UserIcon />, empty: 'It is just you so far', why: 'Invite the people you plan and ship with.' },
];

export default function FirstRun() {
  const compact = useCompact();
  const { toast } = useToast();
  const [section, setSection] = useState('projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [invited, setInvited] = useState(0);
  const [dialog, setDialog] = useState<'project' | 'invite' | null>(null);
  const [name, setName] = useState('');
  const [template, setTemplate] = useState('launch');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();
  const [importFailed, setImportFailed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const steps = [
    { label: 'Create your workspace', done: true },
    { label: 'Create a project', done: projects.length > 0, action: () => open('project') },
    { label: 'Invite a teammate', done: invited > 0, action: () => open('invite') },
  ];
  const complete = steps.filter((s) => s.done).length;
  const current = sections.find((s) => s.value === section)!;
  function open(kind: 'project' | 'invite') { setName(''); setEmail(''); setError(undefined); setDialog(kind); }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (dialog === 'project') {
      if (!name.trim()) return setError('Give the project a name.');
      setProjects([...projects, { name: name.trim(), template: templates.find((t) => t.value === template)!.label }]);
      setSection('projects');
      toast({ title: 'Project created', variant: 'success' });
    } else {
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setError('Enter a complete email address.');
      setInvited(invited + 1);
      toast({ title: 'Invitation sent', description: email.trim(), variant: 'success' });
    }
    setDialog(null);
  };

  const checklist = !dismissed && (
    <Card className="fr-checklist">
      <Progress label={complete === steps.length ? 'Your workspace is ready' : 'Get set up'} value={complete} max={steps.length} format={{ style: 'decimal' }} showValue={false} />
      <ul>
        {steps.map((s) => (
          <li key={s.label} data-done={s.done || undefined}>
            <span className="fr-mark" aria-hidden="true">{s.done && <CheckIcon />}</span>
            <span>{s.label}{s.done && <span className="fr-sr"> (done)</span>}</span>
            {!s.done && <Button variant="ghost" size="sm" aria-label={`Start: ${s.label}`} onClick={s.action}>Start</Button>}
          </li>
        ))}
      </ul>
      {complete === steps.length && <Button variant="secondary" size="sm" onClick={() => setDismissed(true)}>Dismiss</Button>}
    </Card>
  );

  const body = section === 'projects' && projects.length ? (
    <ul className="fr-projects">
      {projects.map((p) => (
        <li key={p.name}><Card interactive className="fr-project"><Avatar name={p.name} shape="square" /><div><a href={`#${p.name}`}>{p.name}</a><span className="fr-muted">{p.template} · No issues yet</span></div></Card></li>
      ))}
    </ul>
  ) : (
    <EmptyState
      headingLevel={2}
      icon={current.icon}
      title={current.empty}
      description={current.why}
      actions={
        section === 'team' ? <Button onClick={() => open('invite')}>Invite a teammate</Button>
        : section === 'inbox' ? undefined
        : <>
            <Button onClick={() => open('project')}>Create a project</Button>
            {section === 'projects' && <Button variant="secondary" onClick={() => setImportFailed(true)}>Import from CSV</Button>}
          </>
      }
    />
  );

  return (
    <div className="fr">
      {!compact && (
        <nav className="fr-side" aria-label="Workspace">
          <strong><Avatar name="Wayfare Labs" shape="square" size="sm" />Wayfare Labs</strong>
          {sections.map((s) => <button key={s.value} type="button" className="ds-focusable" aria-current={section === s.value ? 'page' : undefined} onClick={() => setSection(s.value)}>{s.icon}{s.label}</button>)}
        </nav>
      )}
      <main className="fr-main" tabIndex={0}>
        <div className="fr-inner">
          <header><h1>{current.label}</h1>{!compact && section === 'projects' && projects.length > 0 && <Button size="sm" iconStart={<PlusIcon />} onClick={() => open('project')}>New project</Button>}</header>
          {importFailed && section === 'projects' && <Alert variant="destructive" title="That file could not be read" onDismiss={() => setImportFailed(false)}>This sample has no importer. Wire this button to yours, and keep the message specific: which row failed, and why.</Alert>}
          {body}
          {checklist}
        </div>
      </main>
      {compact && projects.length > 0 && section === 'projects' && <Fab className="fr-fab" label="New project" icon={<PlusIcon />} onClick={() => open('project')} />}
      {compact && <TabBar items={sections.map((s) => ({ value: s.value, label: s.label, icon: s.icon }))} value={section} onValueChange={setSection} />}

      <Dialog open={dialog !== null} onOpenChange={(o) => !o && setDialog(null)} title={dialog === 'invite' ? 'Invite a teammate' : 'New project'}>
        <form className="fr-form" onSubmit={submit} noValidate>
          {dialog === 'invite'
            ? <Input label="Email address" type="email" autoFocus autoComplete="off" value={email} error={error} onValueChange={(v) => { setEmail(v); setError(undefined); }} />
            : <>
                <Input label="Project name" autoFocus autoComplete="off" placeholder="Offline trips" value={name} error={error} onValueChange={(v) => { setName(v); setError(undefined); }} />
                <RadioGroup variant="card" label="Start from" options={templates} value={template} onValueChange={setTemplate} />
              </>}
          <Button type="submit">{dialog === 'invite' ? 'Send invitation' : 'Create project'}</Button>
        </form>
      </Dialog>
    </div>
  );
}
