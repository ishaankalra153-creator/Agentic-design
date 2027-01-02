import { Avatar, Button } from '../../../src';

const agents = [
  { name: 'Elena Voss', status: 'online', note: 'Online · 3 open chats' },
  { name: 'Marcus Chen', status: 'busy', note: 'On a call' },
  { name: 'Aisha Bello', status: 'away', note: 'Away for 20 min' },
  { name: 'Wen Li', status: 'offline', note: 'Back Monday' },
] as const;

export default function Example() {
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">Hand over conversation</span></div>
      <ul className="items">
        {agents.map((agent) => (
          <li className="item" key={agent.name}>
            <Avatar name={agent.name} status={agent.status} />
            <span className="item-main"><span className="item-title">{agent.name}</span><span className="muted small">{agent.note}</span></span>
            <Button size="sm" variant="secondary" disabled={agent.status === 'offline'}>Assign</Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
