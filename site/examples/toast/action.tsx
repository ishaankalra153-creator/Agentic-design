import { Button, useToast } from '../../../src';

export default function Example() {
  const { toast } = useToast();
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast({
          title: 'Page archived',
          timeout: 0,
          action: { label: 'Undo', onClick: () => toast({ title: 'Restored', variant: 'success' }) },
        })
      }
    >
      Archive page
    </Button>
  );
}
