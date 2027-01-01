import { useState } from 'react';
import { Alert, Button } from '../../../src';

export default function Dismiss() {
  const [open, setOpen] = useState(true);
  if (!open) return <Button variant="secondary" onClick={() => setOpen(true)}>Show again</Button>;
  return (
    <Alert title="A new version is ready" onDismiss={() => setOpen(false)}>
      Reload when you finish what you are doing.
    </Alert>
  );
}
