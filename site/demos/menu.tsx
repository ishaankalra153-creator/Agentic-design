import { Button, Menu, useToast } from '../../src';

export default function Demo() {
  const { toast } = useToast();
  return (
    <Menu
      trigger={<Button variant="secondary">Project actions</Button>}
      groups={[
        [
          { label: 'Rename', onSelect: () => toast({ title: 'Rename selected' }) },
          { label: 'Duplicate' },
          { label: 'Transfer', disabled: true },
        ],
        [{ label: 'Delete', variant: 'destructive' }],
      ]}
    />
  );
}
