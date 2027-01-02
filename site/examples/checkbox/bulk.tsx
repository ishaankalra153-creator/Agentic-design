import { useState } from 'react';
import { Button, Checkbox } from '../../../src';

const receipts = ['Taxi to airport · $34', 'Team dinner · $218', 'Conference pass · $450'];

export default function Example() {
  const [picked, setPicked] = useState([receipts[0]!]);
  return (
    <div className="app" data-width="md">
      <div className="app-head">
        <Checkbox label={picked.length ? `${picked.length} selected` : 'Select all'} checked={picked.length === receipts.length} indeterminate={picked.length > 0 && picked.length < receipts.length} onCheckedChange={(on) => setPicked(on ? receipts : [])} />
        <Button size="sm" disabled={!picked.length}>Approve</Button>
      </div>
      <ul className="items">
        {receipts.map((r) => (
          <li className="item" key={r}><Checkbox label={r} checked={picked.includes(r)} onCheckedChange={(on) => setPicked(on ? [...picked, r] : picked.filter((x) => x !== r))} /></li>
        ))}
      </ul>
    </div>
  );
}
