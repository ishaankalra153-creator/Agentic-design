/**
 * Empty states that lead somewhere: from a blank workspace to a first project.
 * Desktop: sidebar, a centred starting point and a setup checklist.
 * Phone: the same steps stacked, with tabs and a floating create button.
 */
import { useState, type FormEvent } from 'react';
import { Alert, Avatar, Badge, Button, Card, CheckIcon, Dialog, EmptyState, Fab, FileIcon, FolderIcon, HomeIcon, InboxIcon, Input, WarningIcon, ClockIcon, PlusIcon, Progress, RadioGroup, TabBar, UserIcon, useCompact, useToast } from '../../../src';
import './first-run.css';

type Project = { name: string; template: string };
const templates = [
  { value: 'launch', label: 'Product launch', description: 'Milestones for design, beta and release.', example: 'Offline trips', includes: ['3 milestones', '7 tasks'], icon: <ClockIcon /> },
  { value: 'bugs', label: 'Bug triage', description: 'A queue with priorities and owners.', example: 'Checkout reliability', includes: ['4 priorities', 'Weekly review'], icon: <WarningIcon /> },
  { value: 'blank', label: 'Blank', description: 'Start with nothing and add your own.', example: 'Untitled project', includes: ['No setup'], icon: <FileIcon /> },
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
  function open(kind: 'project' | 'invite', from = 'launch') { setName(''); setEmail(''); setError(undefined); setTemplate(from); setDialog(kind); }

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
      <p className="fr-muted">{complete} of {steps.length} steps done</p>
      <ul>
        {steps.map((s) => (
          <li key={s.label} data-done={s.done || undefined}>
            <span className="fr-mark" aria-hidden="true">{s.done && <CheckIcon />}</span>
            <span>{s.label}{s.done && <span className="fr-sr"> (done)</span>}</span>
            {!s.done && <Button variant="secondary" size="sm" aria-label={`Start: ${s.label}`} onClick={s.action}>Start</Button>}
          </li>
        ))}
      </ul>
      {complete === steps.length && <Button variant="secondary" size="sm" onClick={() => setDismissed(true)}>Dismiss</Button>}
    </Card>
  );

  const gallery = (
    <div className="fr-start">
      <div className="fr-intro">
        <h2>Create your first project</h2>
        <p className="fr-muted">A project groups the work towards one outcome, with a target date. Pick a starting point; you can change everything later.</p>
      </div>
      <ul className="fr-templates">
        {templates.map((t) => (
          <li key={t.value}>
            <button type="button" className="fr-template ds-focusable" onClick={() => open('project', t.value)}>
              <span className="fr-template-icon" data-kind={t.value} aria-hidden="true">{t.icon}</span>
              <span className="fr-template-text">
                <strong>{t.label}</strong>
                <span className="fr-muted">{t.description}</span>
                <span className="fr-template-tags">{t.includes.map((x) => <Badge key={x} size="sm" appearance="outline">{x}</Badge>)}</span>
              </span>
              <PlusIcon />
            </button>
          </li>
        ))}
      </ul>
      <div className="fr-import"><span className="fr-muted">Already tracking work somewhere else?</span><Button variant="secondary" size="sm" onClick={() => setImportFailed(true)}>Import from CSV</Button></div>
    </div>
  );

  const body = section === 'projects' && projects.length ? (
    <ul className="fr-projects">
      {projects.map((p) => (
        <li key={p.name}><Card interactive className="fr-project"><Avatar name={p.name} shape="square" tinted /><div><a href={`#${p.name}`}>{p.name}</a><span className="fr-muted">{p.template} · No issues yet</span></div><Badge size="sm">Planned</Badge><Avatar name="Priya Raman" size="xs" tinted /></Card></li>
      ))}
    </ul>
  ) : section === 'projects' ? gallery : (
    <EmptyState
      headingLevel={2}
      icon={current.icon}
      title={current.empty}
      description={current.why}
      actions={
        section === 'team' ? <Button onClick={() => open('invite')}>Invite a teammate</Button>
        : section === 'inbox' ? <Button variant="secondary" onClick={() => setSection('projects')}>Go to projects</Button>
        : <Button onClick={() => open('project')}>Create a project</Button>
      }
    />
  );

  return (
    <div className="fr">
      {!compact && (
        <nav className="fr-side" aria-label="Workspace">
          <strong><Avatar name="Wayfare Labs" shape="square" size="sm" tinted />Wayfare Labs</strong>
          {sections.map((s) => <button key={s.value} type="button" className="ds-focusable" aria-current={section === s.value ? 'page' : undefined} onClick={() => setSection(s.value)}>{s.icon}{s.label}</button>)}
        </nav>
      )}
      <main className="fr-main" tabIndex={0}>
        <header className="fr-head"><h1>{current.label}</h1>{!compact && section === 'projects' && <Button size="sm" iconStart={<PlusIcon />} onClick={() => open('project')}>New project</Button>}</header>
        <div className="fr-inner">
          {importFailed && section === 'projects' && <Alert variant="destructive" title="That file could not be read" onDismiss={() => setImportFailed(false)}>This sample has no importer. Wire this button to yours, and keep the message specific: which row failed, and why.</Alert>}
          {body}
          {checklist}
        </div>
      </main>
      {compact && projects.length > 0 && section === 'projects' && <Fab className="fr-fab" label="New project" icon={<PlusIcon />} onClick={() => open('project')} />}
      {compact && <TabBar floating items={sections.map((s) => ({ value: s.value, label: s.label, icon: s.icon }))} value={section} onValueChange={setSection} />}

      <Dialog open={dialog !== null} onOpenChange={(o) => !o && setDialog(null)} title={dialog === 'invite' ? 'Invite a teammate' : 'New project'}>
        <form className="fr-form" onSubmit={submit} noValidate>
          {dialog === 'invite'
            ? <Input label="Email address" type="email" autoFocus autoComplete="off" value={email} error={error} onValueChange={(v) => { setEmail(v); setError(undefined); }} />
            : <>
                <Input label="Project name" autoFocus autoComplete="off" placeholder={templates.find((t) => t.value === template)!.example} value={name} error={error} onValueChange={(v) => { setName(v); setError(undefined); }} />
                <RadioGroup variant="card" label="Start from" options={templates.map(({ value, label, description }) => ({ value, label, description }))} value={template} onValueChange={setTemplate} />
              </>}
          <Button type="submit">{dialog === 'invite' ? 'Send invitation' : 'Create project'}</Button>
        </form>
      </Dialog>
    </div>
  );
}
