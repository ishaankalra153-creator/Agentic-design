import { useState } from 'react';
import { Input } from '../../../src';

export default function Example() {
  const [name, setName] = useState('Website');
  return (
    <div className="stack">
      <Input label="Project name" value={name} onValueChange={setName} description={`${name.length} of 40 characters`} maxLength={40} />
    </div>
  );
}
