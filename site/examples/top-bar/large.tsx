import { ListGroup, ListRow, Button, TopBar } from '../../../src';
import { PlusIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone">
          <TopBar platform={os} title="Trips" largeTitle actions={<Button variant="ghost" size="sm" iconOnly iconStart={<PlusIcon />} aria-label="New trip" />} />
          <ListGroup platform={os} header="Upcoming">
            <ListRow title="Lisbon offsite" subtitle="14–18 Mar" onPress={() => {}} />
            <ListRow title="Berlin visit" subtitle="2–3 Apr" onPress={() => {}} />
          </ListGroup>
        </div>
      ))}
    </div>
  );
}
