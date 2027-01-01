import { useState } from 'react';
import { Switch } from '../../../src';

export default function Example() {
  const [on, setOn] = useState(true);
  return (
    <div className="stack">
      <Switch label="Autosave" checked={on} onCheckedChange={setOn} />
      <span>{on ? 'Changes save as you type.' : 'Changes save when you press Save.'}</span>
    </div>
  );
}
