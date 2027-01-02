import { useState } from 'react';
import { Alert, Button, Input } from '../../../src';

export default function Example() {
  const [note, setNote] = useState(true);
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">Change flight</span></div>
      <div className="app-body">
        <Input label="New departure" defaultValue="16 Mar, 02:10" />
        <Alert variant="warning" title="Fare difference of $86">Charged to the company card when you confirm.</Alert>
        {note && <Alert variant="neutral" title="Your seat will be released" onDismiss={() => setNote(false)}>Choose a new one after changing.</Alert>}
        <Button>Confirm change</Button>
      </div>
    </div>
  );
}
