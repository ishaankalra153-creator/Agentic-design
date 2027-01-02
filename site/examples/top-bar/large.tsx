import { useState } from 'react';
import { Avatar, Button, Input, ListGroup, ListRow, SegmentedControl, TopBar } from '../../../src';
import { PlusIcon } from '../../../src/utils/icons';

const trips = {
  upcoming: [['Lisbon offsite', '14–18 Mar · 6 travellers'], ['Berlin visit', '2–3 Apr · just you'], ['Tokyo summit', '11–16 May · 2 travellers']],
  past: [['Mumbai workshop', '9–10 Jan · 4 travellers'], ['Goa retreat', '2–5 Dec · 11 travellers']],
};

function Phone({ os }: { os: 'ios' | 'android' }) {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  return (
    <div className="phone" data-screen>
      <div className="status-bar" aria-hidden="true"><span>9:41</span><span className="status-dots" /></div>
      <TopBar platform={os} title="Trips" largeTitle
        leading={<Avatar size="sm" tinted name="Priya Raman" />}
        actions={<Button variant="ghost" size="sm" round iconOnly iconStart={<PlusIcon />} aria-label="New trip" />}
        accessory={<>
          <Input label={<span className="sr">Search trips</span>} type="search" placeholder="Search trips" />
          <SegmentedControl fullWidth size="sm" aria-label={`Which trips, ${os}`} value={tab} onValueChange={(v) => setTab(v as 'past')} options={[{ value: 'upcoming', label: 'Upcoming', count: 3 }, { value: 'past', label: 'Past' }]} />
        </>} />
      <div className="phone-scroll">
        <ListGroup platform={os}>
          {trips[tab].map(([title, subtitle]) => <ListRow key={title} title={title!} subtitle={subtitle} onPress={() => {}} />)}
        </ListGroup>
      </div>
    </div>
  );
}

export default function Example() {
  return <div className="phones"><Phone os="ios" /><Phone os="android" /></div>;
}
