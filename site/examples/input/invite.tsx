import { useState } from 'react';
import { Button, Input } from '../../../src';

export default function Example() {
  const [email, setEmail] = useState('marcus.chen@');
  const invalid = !/^\S+@\S+\.\S+$/.test(email);
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">Invite to Wayfare Labs</span></div>
      <div className="app-body">
        <Input label="Work email" type="email" value={email} onValueChange={setEmail} error={invalid ? 'Add the part after @, such as wayfare.com' : undefined} />
        <Input label="Job title" optional placeholder="Product designer" />
        <Input label="Invite link" readOnly defaultValue="wayfare.app/join/7KQ2" suffix={<Button size="sm" variant="secondary">Copy</Button>} />
      </div>
      <div className="app-foot"><span className="muted">2 seats left</span><Button size="sm" disabled={invalid}>Send invite</Button></div>
    </div>
  );
}
