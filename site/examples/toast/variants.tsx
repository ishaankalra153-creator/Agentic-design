import { Button, useToast } from '../../../src';

export default function Example() {
  const { toast } = useToast();
  return (
    <div className="cluster">
      <Button variant="secondary" onClick={() => toast({ title: 'Link copied' })}>Default</Button>
      <Button variant="secondary" onClick={() => toast({ title: 'Itinerary shared', description: 'Sent to 6 travellers.', variant: 'success' })}>Success</Button>
      <Button variant="secondary" onClick={() => toast({ title: 'Saved offline', description: 'Will sync when you reconnect.', variant: 'warning' })}>Warning</Button>
      <Button variant="secondary" onClick={() => toast({ title: 'Could not send invite', description: 'Check the address and try again.', variant: 'destructive', timeout: 0 })}>Failure</Button>
    </div>
  );
}
