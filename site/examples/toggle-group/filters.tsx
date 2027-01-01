import { useState } from 'react';
import { ToggleGroup } from '../../../src';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => ({ value: d, label: d }));

export default function Example() {
  const [value, setValue] = useState(['Mon', 'Tue']);
  return (
    <div className="stack">
      <ToggleGroup aria-label="Working days" multiple value={value} onValueChange={setValue} options={days} />
      <span>{value.length} selected</span>
    </div>
  );
}
