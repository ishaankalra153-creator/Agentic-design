import { useState } from 'react';
import { Button, ListGroup, ListRow, TopBar } from '../../../src';
import { MoreIcon, ShareIcon } from '../../../src/utils/icons';

export default function Example() {
  const [scrolled, setScrolled] = useState(false);
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone" data-screen>
          <div className="status-bar" aria-hidden="true"><span>9:41</span><span className="status-dots" /></div>
          <TopBar platform={os} scrolled={scrolled} title="Lisbon offsite" subtitle="14–18 Mar · 6 travellers" onBack={() => {}} backLabel="Trips"
            actions={<>
              <Button variant="ghost" size="sm" round iconOnly iconStart={<ShareIcon />} aria-label="Share trip" />
              <Button variant="ghost" size="sm" round iconOnly iconStart={<MoreIcon />} aria-label="More options" />
            </>} />
          <div className="phone-scroll" tabIndex={0} role="region" aria-label={`Trip details, ${os}`} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 4)}>
            <ListGroup platform={os} header="Bookings">
              <ListRow title="Flights" subtitle="TP 1904 · 14 Mar, 02:10" trailing="6" onPress={() => {}} />
              <ListRow title="Hotel" subtitle="Alfama Rooms · 4 nights" trailing="3" onPress={() => {}} />
              <ListRow title="Airport transfer" subtitle="Van, 8 seats" trailing="1" onPress={() => {}} />
            </ListGroup>
            <ListGroup platform={os} header="Agenda">
              <ListRow title="Welcome dinner" subtitle="Fri 19:30 · Time Out Market" onPress={() => {}} />
              <ListRow title="Planning day" subtitle="Sat 09:00 · Second Home" onPress={() => {}} />
              <ListRow title="Sintra day trip" subtitle="Sun 10:00 · Rossio station" onPress={() => {}} />
            </ListGroup>
          </div>
        </div>
      ))}
    </div>
  );
}
