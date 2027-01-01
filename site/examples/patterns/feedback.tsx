import { useState } from 'react';
import { Alert, Button, Input, useToast } from '../../../src';

/** Render inside `ToastProvider`, mounted once at the app root. */
export default function Demo() {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast({ title: 'Changes saved', variant: 'success' });
    }, 1200);
  };
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Trip settings · Lisbon offsite</span></div>
      <div className="app-body">
        <Alert variant="warning" title="Fare hold ends in 3 hours">Issue the tickets or the price may change.</Alert>
        <Input label="Trip name" defaultValue="Lisbon offsite" />
      </div>
      <div className="app-foot">
        <Button variant="ghost" onClick={() => toast({ title: 'Trip archived', action: { label: 'Undo', onClick: () => toast({ title: 'Restored' }) } })}>
          Archive trip
        </Button>
        <Button loading={saving} onClick={save}>Save changes</Button>
      </div>
    </div>
  );
}
