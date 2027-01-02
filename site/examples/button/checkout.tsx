import { useState } from 'react';
import { Badge, Button } from '../../../src';

export default function Example() {
  const [paying, setPaying] = useState(false);
  const pay = () => { setPaying(true); setTimeout(() => setPaying(false), 1800); };
  return (
    <div className="app" data-width="sm">
      <div className="app-head"><span className="app-title">Bengaluru → Lisbon</span><Badge>Economy</Badge></div>
      <div className="app-body">
        <div className="spread"><span className="muted">1 adult, 1 checked bag</span><span className="price">$742</span></div>
        <Button fullWidth size="lg" loading={paying} onClick={pay}>Pay $742</Button>
        <Button fullWidth variant="ghost">Hold this fare for 24 hours</Button>
      </div>
    </div>
  );
}
