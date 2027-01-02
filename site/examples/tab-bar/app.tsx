import { ListGroup, ListRow, TabBar } from '../../../src';
import { AlertIcon, CalendarIcon, MoreIcon, SearchIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone">
          <ListGroup platform={os} header="Upcoming">
            <ListRow title="Lisbon offsite" subtitle="14–18 Mar" onPress={() => {}} />
            <ListRow title="Berlin visit" subtitle="2–3 Apr" onPress={() => {}} />
          </ListGroup>
          <TabBar platform={os} label={`Main, ${os}`} defaultValue="trips" items={[
            { value: 'trips', label: 'Trips', icon: <CalendarIcon /> },
            { value: 'search', label: 'Search', icon: <SearchIcon /> },
            { value: 'inbox', label: 'Inbox', icon: <AlertIcon />, badge: 3 },
            { value: 'more', label: 'More', icon: <MoreIcon />, badge: true },
          ]} />
        </div>
      ))}
    </div>
  );
}
