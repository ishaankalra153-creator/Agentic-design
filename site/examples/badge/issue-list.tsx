import { Avatar, Badge } from '../../../src';

const issues = [
  { id: 'MOB-412', title: 'Offline receipts fail to open', status: 'In progress', tone: 'primary', label: 'Bug', owner: 'Marcus Chen', blocker: true },
  { id: 'MOB-398', title: 'Fare breakdown on trip summary', status: 'In review', tone: 'warning', label: 'Feature', owner: 'Elena Voss' },
  { id: 'MOB-377', title: 'Rename “Rides” to “Trips” everywhere it appears in settings', status: 'Done', tone: 'success', label: 'Copy', owner: 'Aisha Bello' },
  { id: 'MOB-365', title: 'Dark mode map tiles', status: 'Backlog', tone: 'neutral', label: 'Design', owner: 'Priya Raman' },
] as const;

export default function Example() {
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Active issues</span><Badge size="sm">{issues.length}</Badge></div>
      <ul className="items">
        {issues.map((issue) => (
          <li className="item" key={issue.id}>
            <span className="id hide-narrow">{issue.id}</span>
            <span className="item-main"><span className="item-title">{issue.title}</span></span>
            {'blocker' in issue && <Badge size="sm" appearance="solid" variant="destructive">Blocker</Badge>}
            <span className="hide-narrow"><Badge size="sm" appearance="outline">{issue.label}</Badge></span>
            <Badge size="sm" variant={issue.tone} dot>{issue.status}</Badge>
            <Avatar name={issue.owner} size="xs" />
          </li>
        ))}
      </ul>
    </div>
  );
}
