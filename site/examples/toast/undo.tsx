import { useState } from 'react';
import { Button, useToast } from '../../../src';

export default function Example() {
  const { toast } = useToast();
  const [archived, setArchived] = useState(false);
  const archive = () => {
    setArchived(true);
    toast({ title: 'MOB-365 archived', action: { label: 'Undo', onClick: () => setArchived(false) } });
  };
  return (
    <div className="app">
      <div className="item">
        <span className="id">MOB-365</span>
        <span className="item-main"><span className="item-title">{archived ? 'Archived' : 'Dark mode map tiles'}</span></span>
        <Button size="sm" variant="secondary" disabled={archived} onClick={archive}>Archive</Button>
      </div>
    </div>
  );
}
