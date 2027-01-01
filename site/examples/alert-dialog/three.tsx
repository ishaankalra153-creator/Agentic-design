import { AlertDialog, Button } from '../../../src';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Itinerary editor</span><span className="muted small">Lisbon offsite · unsaved changes</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Wed 15 Mar</span><span className="muted small">Offsite, day one</span></span><span className="num">09:00</span></li>
        <li className="item"><span className="item-main"><span className="item-title">Wed 15 Mar</span><span className="muted small">Team dinner</span></span><span className="num">19:30</span></li>
      </ul>
      <div className="app-foot">
        <AlertDialog title="Save this itinerary?" message="You moved two activities." trigger={<Button variant="secondary">Leave editor</Button>}
          actions={[{ label: 'Save' }, { label: 'Discard changes', role: 'destructive' }, { label: 'Keep editing', role: 'cancel' }]} />
      </div>
    </div>
  );
}
