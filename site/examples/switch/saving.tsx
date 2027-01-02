import { useState } from 'react';
import { Badge, Switch, useToast } from '../../../src';

export default function Example() {
  const [on, setOn] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const change = (next: boolean) => {
    setOn(next);
    setSaving(true);
    setTimeout(() => { setSaving(false); toast({ title: next ? 'Sharing turned on' : 'Sharing turned off', variant: 'success' }); }, 1400);
  };
  return (
    <div className="app" data-width="md">
      <div className="app-body">
        <div className="spread"><span className="app-title">Lisbon offsite</span><Badge variant={on ? 'success' : 'neutral'} dot>{on ? 'Link is live' : 'Private'}</Badge></div>
        <Switch side="end" label="Share itinerary by link" checked={on} loading={saving} onCheckedChange={change} />
      </div>
    </div>
  );
}
