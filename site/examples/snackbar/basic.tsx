import { useState } from 'react';
import { Button, Snackbar } from '../../../src';

export default function Example() {
  const [shown, setShown] = useState<'ios' | 'android' | null>(null);
  return (
    <div className="row">
      {(['ios', 'android'] as const).map((os) => (
        <Button key={os} variant="secondary" onClick={() => setShown(os)}>
          Archive on {os}
        </Button>
      ))}
      <Snackbar
        platform={shown ?? 'ios'}
        open={shown !== null}
        onOpenChange={(open) => !open && setShown(null)}
        message="Conversation archived"
        action={{ label: 'Undo', onSelect: () => {} }}
      />
    </div>
  );
}
