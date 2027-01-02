import { Alert } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <Alert variant="neutral" title="Times are shown in the airport’s local time" />
      <Alert variant="info" title="New: group booking">Invite up to 20 travellers to one itinerary.</Alert>
      <Alert variant="success" title="All 6 tickets issued" />
      <Alert variant="warning" title="Passport expires within 6 months">Some countries will refuse entry.</Alert>
      <Alert variant="destructive" title="Booking could not be completed">You have not been charged.</Alert>
    </div>
  );
}
