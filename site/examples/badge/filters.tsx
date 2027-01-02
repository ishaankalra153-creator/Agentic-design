import { useState } from 'react';
import { Badge, Button } from '../../../src';

const all = ['Nonstop', 'Under $700', 'Morning departure', 'Checked bag'];

export default function Example() {
  const [on, setOn] = useState(all);
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">Flights to Lisbon</span><Badge variant="primary">{on.length === 1 ? '1 filter' : `${on.length} filters`}</Badge></div>
      <div className="app-body">
        <div className="cluster">
          {on.map((name) => <Badge key={name} appearance="surface" onRemove={() => setOn(on.filter((x) => x !== name))}>{name}</Badge>)}
          {on.length === 0 && <span className="note">No filters. Showing all 42 flights.</span>}
        </div>
      </div>
      <div className="app-foot"><span />{on.length ? <Button variant="ghost" size="sm" onClick={() => setOn([])}>Clear all</Button> : <Button variant="secondary" size="sm" onClick={() => setOn(all)}>Restore</Button>}</div>
    </div>
  );
}
