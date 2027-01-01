import { Card, CardDescription, CardTitle, SegmentedControl, Slider, Switch } from '../../../src';

export default function Settings() {
  return (
    <div className="narrow">
    <Card>
      <CardTitle>Booking preferences</CardTitle>
      <CardDescription>Applied as you change them.</CardDescription>
      <div className="settings">
        <Switch side="end" label="Hold fares automatically" description="Keeps a price for 24 hours while you wait for approval." defaultChecked />
        <Switch side="end" label="Share my itinerary with the team" />
        <div className="settings-row">
          <span>Seat</span>
          <SegmentedControl aria-label="Seat" size="sm" defaultValue="aisle" options={[{ value: 'aisle', label: 'Aisle' }, { value: 'window', label: 'Window' }]} />
        </div>
        <Slider label="Longest layover (hours)" max={12} defaultValue={4} />
      </div>
    </Card>
    </div>
  );
}
