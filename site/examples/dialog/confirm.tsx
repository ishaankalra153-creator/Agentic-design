import { useState } from 'react';
import { Alert, Button, Dialog, DialogClose, Input } from '../../../src';

export default function Example() {
  const [typed, setTyped] = useState('');
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Workspace settings</span><span className="muted small">Wayfare Labs · 14 members</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Plan</span><span className="muted small">Business, renews 1 April</span></span><span className="num">$336</span></li>
        <li className="item"><span className="item-main"><span className="item-title">Projects</span><span className="muted small">214 issues</span></span><span className="num">6</span></li>
      </ul>
      <div className="app-foot">
        <Dialog
          size="sm"
          trigger={<Button variant="destructive">Delete workspace</Button>}
          title="Delete Wayfare Labs?"
          footer={<><DialogClose render={<Button variant="secondary" />}>Keep workspace</DialogClose><DialogClose render={<Button variant="destructive" disabled={typed !== 'wayfare-labs'} />}>Delete workspace</DialogClose></>}
        >
          <Alert variant="destructive" title="214 issues and 6 projects will be removed">14 members lose access immediately.</Alert>
          <Input label="Type wayfare-labs to confirm" value={typed} onValueChange={setTyped} autoComplete="off" />
        </Dialog>
      </div>
    </div>
  );
}
