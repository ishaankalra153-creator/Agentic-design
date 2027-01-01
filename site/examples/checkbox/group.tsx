import { useState } from 'react';
import { Checkbox } from '../../../src';

export default function Example() {
  const [picked, setPicked] = useState(['Email']);
  return (
    <div className="stack">
      <Checkbox label="All channels" checked={picked.length === 2} indeterminate={picked.length === 1} onCheckedChange={(on) => setPicked(on ? ['Email', 'SMS'] : [])} />
      {['Email', 'SMS'].map((channel) => (
        <Checkbox
          key={channel}
          label={channel}
          checked={picked.includes(channel)}
          onCheckedChange={(on) => setPicked(on ? [...picked, channel] : picked.filter((item) => item !== channel))}
        />
      ))}
    </div>
  );
}
