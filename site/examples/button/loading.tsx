import { useState } from 'react';
import { Button } from '../../../src';

export default function Example() {
  const [saving, setSaving] = useState(false);
  return (
    <Button
      loading={saving}
      onClick={() => {
        setSaving(true);
        setTimeout(() => setSaving(false), 1500);
      }}
    >
      Save changes
    </Button>
  );
}
