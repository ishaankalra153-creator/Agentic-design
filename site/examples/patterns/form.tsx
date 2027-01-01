import { useState, type FormEvent } from 'react';
import { Button, Checkbox, Input, RadioGroup, Select, Textarea, useToast } from '../../../src';

/** Render inside `ToastProvider`, mounted once at the app root. */
export default function ProjectForm() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return setError('Enter a project name.');
    setError('');
    toast({ title: `Created ${name.trim()}`, variant: 'success' });
  };
  return (
    <div className="narrow">
    <div className="app-head"><span className="app-title">New project in Wayfare Labs</span></div>
    <form className="form" onSubmit={submit} noValidate>
      <Input label="Project name" value={name} error={error} onValueChange={(next) => { setName(next); if (next.trim()) setError(''); }} />
      <Textarea label="Description" description="Optional. Shown to your team." rows={3} />
      <Select label="Team" placeholder="Choose a team" options={[{ value: 'design', label: 'Design' }, { value: 'eng', label: 'Engineering' }]} />
      <RadioGroup label="Visibility" defaultValue="team" options={[{ value: 'team', label: 'Team only' }, { value: 'public', label: 'Anyone with the link' }]} />
      <Checkbox label="Email me when someone joins" />
      <div className="form-actions">
        <Button variant="ghost" type="reset" onClick={() => { setName(''); setError(''); }}>Reset</Button>
        <Button type="submit">Create project</Button>
      </div>
    </form>
    </div>
  );
}
