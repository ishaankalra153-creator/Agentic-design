import { ListGroup, ListRow, Switch } from '../../../src';

export default function Example() {
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone">
          <ListGroup platform={os} header="Account" footer="Changes apply to all devices.">
            <ListRow title="Profile" subtitle="Name and photo" onPress={() => {}} />
            <ListRow title="Plan" trailing="Team" onPress={() => {}} />
            <ListRow title="Notifications" trailing={<Switch label={<span className="sr">Notifications, {os}</span>} defaultChecked />} />
          </ListGroup>
        </div>
      ))}
    </div>
  );
}
