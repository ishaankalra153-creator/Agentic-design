import { Button, EmptyState } from '../../../src';
import { PlusIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Trips</span></div>
      <EmptyState icon={<PlusIcon variant="outline" />} title="Plan your first trip" description="Itineraries, tickets and receipts for your team will collect here." actions={<><Button size="sm">New trip</Button><Button size="sm" variant="ghost">Import a booking</Button></>} />
    </div>
  );
}
