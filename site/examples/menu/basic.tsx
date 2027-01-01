import { Button, Menu } from '../../../src';

export default function Example() {
  return (
    <Menu
      trigger={<Button variant="secondary">Project actions</Button>}
      groups={[
        [{ label: 'Rename' }, { label: 'Duplicate' }],
        [{ label: 'Delete', variant: 'destructive' }],
      ]}
    />
  );
}
