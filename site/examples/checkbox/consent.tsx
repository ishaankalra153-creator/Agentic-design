import { useState } from 'react';
import { Button, Checkbox } from '../../../src';

export default function Example() {
  const [agreed, setAgreed] = useState(false);
  const [tried, setTried] = useState(false);
  return (
    <div className="narrow col">
      <Checkbox label="I have checked passport names" checked={agreed} onCheckedChange={setAgreed} error={tried && !agreed ? 'Confirm the names before ticketing' : undefined} />
      <div><Button onClick={() => setTried(true)}>Issue tickets</Button></div>
    </div>
  );
}
