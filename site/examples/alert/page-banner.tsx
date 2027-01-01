import { Alert, Button } from '../../../src';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Billing</span></div>
      <div className="app-body">
        <Alert variant="destructive" title="Payment for March failed" action={<Button size="sm">Update card</Button>}>
          Visa ending 4417 was declined. Bookings pause on 12 Mar.
        </Alert>
        <div className="spread"><span>Business plan · 14 seats</span><span className="price">$336</span></div>
      </div>
    </div>
  );
}
