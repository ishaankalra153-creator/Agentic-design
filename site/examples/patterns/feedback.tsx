import { useState } from 'react';
import { Alert, Button, useToast } from '../../../src';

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
    <div className="stack">
      <Alert variant="warning" title="Your trial ends in 3 days">Add a payment method to keep your projects.</Alert>
      <div className="row">
        <Button loading={saving} onClick={save}>Save changes</Button>
        <Button variant="secondary" onClick={() => toast({ title: 'Project archived', action: { label: 'Undo', onClick: () => toast({ title: 'Restored' }) } })}>
          Archive
        </Button>
      </div>
    </div>
  );
}
