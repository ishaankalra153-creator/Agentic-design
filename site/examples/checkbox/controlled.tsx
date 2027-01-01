import { useState } from 'react';
import { Checkbox } from '../../../src';

export default function Example() {
  const [accepted, setAccepted] = useState(false);
  return (
    <div className="stack">
      <Checkbox label="I accept the terms" checked={accepted} onCheckedChange={setAccepted} />
      <span>{accepted ? 'Accepted' : 'Not accepted yet'}</span>
    </div>
  );
}
