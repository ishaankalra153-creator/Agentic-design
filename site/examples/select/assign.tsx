import { Avatar, Select } from '../../../src';

const people = ['Priya Raman', 'Marcus Chen', 'Elena Voss'].map((name) => ({ value: name, label: name, icon: <Avatar name={name} size="xs" /> }));

export default function Example() {
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">MOB-412 · Offline receipts</span></div>
      <div className="app-body">
        <div className="cols">
          <Select size="sm" label="Status" defaultValue="progress" options={[{ value: 'backlog', label: 'Backlog' }, { value: 'progress', label: 'In progress' }, { value: 'review', label: 'In review' }, { value: 'done', label: 'Done' }]} />
          <Select size="sm" label="Priority" defaultValue="high" options={[{ value: 'urgent', label: 'Urgent' }, { value: 'high', label: 'High' }, { value: 'low', label: 'Low' }]} />
        </div>
        <Select label="Assignee" placeholder="Unassigned" options={people} />
      </div>
    </div>
  );
}
