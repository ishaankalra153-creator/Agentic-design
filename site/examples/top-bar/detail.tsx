import { ListGroup, ListRow, Button, TopBar } from '../../../src';

export default function Example() {
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone">
          <TopBar platform={os} title="Lisbon offsite" subtitle="14–18 Mar · 6 travellers" onBack={() => {}} backLabel="Trips" actions={<Button variant="ghost" size="sm">Share</Button>} />
          <ListGroup platform={os}>
            <ListRow title="Flights" subtitle="TP 1904 · 14 Mar, 02:10" trailing="6" onPress={() => {}} />
            <ListRow title="Hotel" subtitle="Alfama Rooms · 4 nights" trailing="3" onPress={() => {}} />
          </ListGroup>
        </div>
      ))}
    </div>
  );
}
