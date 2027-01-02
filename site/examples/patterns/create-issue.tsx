import { useRef, useState, type KeyboardEvent } from 'react';
import { Alert, AlertDialog, Avatar, Button, Dialog, Input, Kbd, Menu, Switch, Textarea, useToast, CloseIcon, FileIcon, FolderIcon, PaperclipIcon, PlusIcon } from '../../../src';
import './create-issue.css';

export type NewIssue = {
  title: string; description: string; status: string; priority: string;
  assignee: string | null; project: string | null; labels: string[]; files: string[];
};

const statuses = ['Backlog', 'Todo', 'In progress'];
const priorities = ['No priority', 'Urgent', 'High', 'Medium', 'Low'];
const people = ['Priya Raman', 'Marcus Chen', 'Elena Voss', 'Tomás Ortega'];
const projects = ['Checkout reliability', 'Trip planner', 'Offline mode'];
const labelOptions = ['Bug', 'Feature', 'Design', 'Chore'];
/** Status and priority are read by shape as well as by name. */
const StateDot = ({ value }: { value: string }) => <span className="ci-state" data-state={value} aria-hidden="true" />;
const Bars = ({ value }: { value: string }) => (
  <span className="ci-bars" data-level={value} aria-hidden="true"><i /><i /><i /></span>
);
const blank: NewIssue = { title: '', description: '', status: 'Todo', priority: 'No priority', assignee: null, project: null, labels: [], files: [] };

/** Replace with your API call. Reject to show the error state. */
const saveIssue = (issue: NewIssue) => new Promise<{ id: string }>((resolve, reject) =>
  setTimeout(() => (navigator.onLine ? resolve({ id: `MOB-${430 + issue.title.length % 50}` }) : reject(new Error('offline'))), 600));

export default function CreateIssue({ onCreate = saveIssue, defaultOpen = true }: { onCreate?: (issue: NewIssue) => Promise<{ id: string }>; defaultOpen?: boolean }) {
  const { toast } = useToast();
  const [open, setOpen] = useState(defaultOpen);
  const [discard, setDiscard] = useState(false);
  const [issue, setIssue] = useState(blank);
  const [more, setMore] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<'title' | 'save' | null>(null);
  const title = useRef<HTMLInputElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const set = <K extends keyof NewIssue>(key: K, value: NewIssue[K]) => setIssue((i) => ({ ...i, [key]: value }));
  const dirty = Boolean(issue.title || issue.description || issue.files.length);

  const attach = (list: FileList) => set('files', [...new Set([...issue.files, ...Array.from(list, (f) => f.name)])]);

  const submit = async () => {
    if (saving) return;
    if (!issue.title.trim()) { setError('title'); title.current?.focus(); return; }
    setSaving(true);
    setError(null);
    try {
      const { id } = await onCreate(issue);
      toast({ title: `${id} created`, description: issue.title, variant: 'success', action: { label: 'View issue', onClick: () => {} } });
      // "Create more" keeps the properties, so a batch can be filed quickly.
      setIssue(more ? { ...issue, title: '', description: '', files: [] } : blank);
      if (more) title.current?.focus(); else setOpen(false);
    } catch {
      setError('save');
    } finally {
      setSaving(false);
    }
  };
  const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); submit(); } };

  const pick = (name: string, value: string | null, options: string[], onPick: (v: string | null) => void, none?: string) => (
    <Menu
      trigger={
        <button type="button" className="ci-pill ds-focusable" aria-label={`${name}: ${value ?? 'none'}`} data-empty={!value || undefined}>
          {name === 'Status' && <StateDot value={value ?? 'Todo'} />}
          {name === 'Priority' && <Bars value={value ?? 'none'} />}
          {name === 'Assignee' && (value ? <Avatar name={value} size="xs" tinted /> : <span className="ci-nobody" aria-hidden="true" />)}
          {name === 'Project' && <FolderIcon />}
          {value ?? name}
        </button>
      }
      groups={[[...(none ? [{ label: none, checked: !value, onSelect: () => onPick(null) }] : []), ...options.map((o) => ({ label: o, checked: value === o, onSelect: () => onPick(o) }))]]}
    />
  );

  return (
    <div className="ci">
      <header className="ci-bar">
        <h1 className="ds-text-title">Mobile issues</h1>
        <Button size="sm" iconStart={<PlusIcon />} onClick={() => setOpen(true)}>New issue</Button>
      </header>
      <Dialog
        size="lg"
        title="New issue in Mobile"
        open={open}
        initialFocus={title}
        onOpenChange={(next) => { if (!next && dirty) setDiscard(true); else setOpen(next); }}
      >
        <div className="ci-body" onKeyDown={onKeyDown}>
          <Input ref={title} label="Title" placeholder="Summarise the problem in a sentence" maxLength={200} value={issue.title} error={error === 'title' ? 'Add a title. It is the only required field.' : undefined} onValueChange={(v) => { set('title', v); if (error === 'title') setError(null); }} />
          <Textarea label="Description" rows={8} placeholder="What happened, what did you expect, and how can someone reproduce it?" value={issue.description} onChange={(e) => set('description', e.target.value)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { if (!e.dataTransfer.files.length) return; e.preventDefault(); attach(e.dataTransfer.files); }} toolbar={<><Button variant="ghost" size="sm" iconStart={<PaperclipIcon />} onClick={() => file.current?.click()}>Attach files</Button><span className="ci-drop">or drop them here</span></>} />
          {issue.files.length > 0 && (
            <ul className="ci-files" aria-label="Attachments">
              {issue.files.map((f) => (
                <li key={f}><FileIcon /><span>{f}</span><button type="button" className="ds-focusable" aria-label={`Remove ${f}`} onClick={() => set('files', issue.files.filter((x) => x !== f))}><CloseIcon /></button></li>
              ))}
            </ul>
          )}
          <div className="ci-pills">
            {pick('Status', issue.status, statuses, (v) => set('status', v ?? 'Todo'))}
            {pick('Priority', issue.priority === 'No priority' ? null : issue.priority, priorities.slice(1), (v) => set('priority', v ?? 'No priority'), 'No priority')}
            {pick('Assignee', issue.assignee, people, (v) => set('assignee', v), 'Unassigned')}
            {pick('Project', issue.project, projects, (v) => set('project', v), 'No project')}
            <Menu
              trigger={<button type="button" className="ci-pill ds-focusable" data-empty={!issue.labels.length || undefined} aria-label={`Labels: ${issue.labels.join(', ') || 'none'}`}><PlusIcon />{issue.labels.join(', ') || 'Labels'}</button>}
              groups={[labelOptions.map((l) => ({ label: l, checked: issue.labels.includes(l), onSelect: () => set('labels', issue.labels.includes(l) ? issue.labels.filter((x) => x !== l) : [...issue.labels, l]) }))]}
            />
          </div>
          {error === 'save' && (
            <Alert variant="destructive" title="The issue was not created">Check your connection and try again. Everything you typed is still here.</Alert>
          )}
          <footer className="ci-footer">
            <input ref={file} type="file" multiple hidden onChange={(e) => { if (e.target.files) attach(e.target.files); e.target.value = ''; }} />
            <span className="ci-spacer" />
            <Switch size="sm" label="Create more" checked={more} onCheckedChange={setMore} />
            <Button size="sm" loading={saving} onClick={submit}>{error === 'save' ? 'Try again' : 'Create issue'}<span className="ci-keys" aria-hidden="true"><Kbd>⌘</Kbd><Kbd>↵</Kbd></span></Button>
          </footer>
        </div>
      </Dialog>
      <AlertDialog
        open={discard}
        onOpenChange={setDiscard}
        title="Discard this issue?"
        message="The title, description and attachments will be lost."
        actions={[{ label: 'Keep editing', role: 'cancel' }, { label: 'Discard', role: 'destructive', onSelect: () => { setIssue(blank); setError(null); setOpen(false); } }]}
      />
    </div>
  );
}
