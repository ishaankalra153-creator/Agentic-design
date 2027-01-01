import { useState } from 'react';
import { Avatar, Badge, Button, Card, CardDescription, CardTitle, EmptyState, SegmentedControl, Skeleton } from '../../../src';

const projects = [
  { name: 'Website redesign', owner: 'Priya Raman', state: 'Active' },
  { name: 'Mobile app', owner: 'Marcus Chen', state: 'Review' },
];

export default function States() {
  const [view, setView] = useState('loading');
  return (
    <div className="pattern">
      <SegmentedControl aria-label="Preview state" size="sm" value={view} onValueChange={setView} options={[{ value: 'loading', label: 'Loading' }, { value: 'empty', label: 'Empty' }, { value: 'ready', label: 'Ready' }, { value: 'error', label: 'Failed' }]} />
      <div className="cards" aria-busy={view === 'loading'}>
        {view === 'loading' && projects.map((p) => (
          <Card key={p.name}>
            <Skeleton width="60%" />
            <Skeleton lines={2} />
            <Skeleton shape="circle" />
          </Card>
        ))}
        {view === 'ready' && projects.map((p) => (
          <Card key={p.name}>
            <CardTitle as="h2">{p.name}</CardTitle>
            <CardDescription>Owned by {p.owner}</CardDescription>
            <div className="person"><Avatar name={p.owner} size="sm" /><Badge variant={p.state === 'Active' ? 'success' : 'primary'}>{p.state}</Badge></div>
          </Card>
        ))}
        {view === 'empty' && <EmptyState headingLevel={2} title="No projects yet" description="Create a project to start tracking work." actions={<Button onClick={() => setView('ready')}>New project</Button>} />}
        {view === 'error' && <EmptyState headingLevel={2} title="Projects did not load" description="Check your connection and try again." actions={<Button variant="secondary" onClick={() => setView('loading')}>Try again</Button>} />}
      </div>
    </div>
  );
}
