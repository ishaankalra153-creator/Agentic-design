import { useState } from 'react';
import { Button, Snackbar } from '../../../src';

export default function Example() {
  const [os, setOs] = useState<'ios' | 'android' | null>(null);
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Upcoming trips</span><span className="muted small">2 trips</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Lisbon offsite</span><span className="muted small">14–18 Mar</span></span><span className="num">6</span></li>
        <li className="item"><span className="item-main"><span className="item-title">Berlin visit</span><span className="muted small">2–3 Apr</span></span><span className="num">2</span></li>
      </ul>
      <div className="app-foot">
        <div className="cluster">
          <Button variant="secondary" onClick={() => setOs('ios')}>iOS: archive trip</Button>
          <Button variant="secondary" onClick={() => setOs('android')}>Android: archive trip</Button>
          <Snackbar open={os !== null} onOpenChange={(open) => !open && setOs(null)} platform={os ?? 'ios'} message="Berlin visit archived" action={{ label: 'Undo', onSelect: () => setOs(null) }} />
        </div>
      </div>
    </div>
  );
}
