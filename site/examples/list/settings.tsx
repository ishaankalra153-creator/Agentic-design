import { Avatar, ListGroup, ListRow, Switch } from '../../../src';

export default function Example() {
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone">
          <ListGroup platform={os} header="Travel profile" footer="Used when we book for you.">
            <ListRow leading={<Avatar name="Priya Raman" size="sm" />} title="Priya Raman" subtitle="priya@wayfare.app" onPress={() => {}} />
            <ListRow title="Seat" trailing="Aisle" onPress={() => {}} />
            <ListRow title="Price alerts" trailing={<Switch label={<span className="sr">Price alerts, {os}</span>} defaultChecked />} />
          </ListGroup>
        </div>
      ))}
    </div>
  );
}
