import { ActionSheet, Button } from '../../../src';
import { CalendarIcon, LinkIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Lisbon offsite</span><span className="muted small">14–18 Mar</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Flights</span><span className="muted small">6 tickets issued</span></span><span className="num">$3,672</span></li>
        <li className="item"><span className="item-main"><span className="item-title">Hotel</span><span className="muted small">3 rooms, 4 nights</span></span><span className="num">$1,704</span></li>
      </ul>
      <div className="app-foot">
        <div className="cluster">
          {(['ios', 'android'] as const).map((os) => (
            <ActionSheet key={os} platform={os} title="Lisbon offsite" message="6 travellers"
              trigger={<Button variant="secondary">{os === 'ios' ? 'iOS' : 'Android'} trip actions</Button>}
              actions={[
                { label: 'Copy itinerary link', icon: <LinkIcon /> },
                { label: 'Add to calendar', icon: <CalendarIcon /> },
                { label: 'Export receipts', disabled: true },
                { label: 'Cancel trip', destructive: true },
              ]} />
          ))}
        </div>
      </div>
    </div>
  );
}
