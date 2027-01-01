import { Button, useToast } from '../../../src';

export default function Example() {
  const { toast } = useToast();
  return (
    <div className="row">
      <Button variant="secondary" onClick={() => toast({ title: 'Draft saved' })}>Show message</Button>
      <Button variant="secondary" onClick={() => toast({ title: 'Changes saved', variant: 'success' })}>Show success</Button>
      <Button variant="secondary" onClick={() => toast({ title: 'Upload failed', description: 'Check your connection.', variant: 'destructive' })}>Show error</Button>
    </div>
  );
}
