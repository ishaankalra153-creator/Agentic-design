import { Timeline } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md"><div className="app-body">
      <Timeline label="Refund progress" items={[
        { title: 'Refund requested', time: '2 Jan, 09:14', description: 'Priya asked for the Lisbon booking to be refunded.' },
        { title: 'Approved by host', time: '2 Jan, 11:02' },
        { title: 'Sent to your bank', time: 'Today', state: 'current', description: '€284, usually 3 to 5 working days.' },
        { title: 'In your account', time: 'By 9 Jan', state: 'upcoming' },
      ]} />
    </div></div>
  );
}
