import { Button, Menu } from '../../../src';

export default function Example() {
  return (
    <Menu
      align="end"
      trigger={<Button variant="ghost">More</Button>}
      groups={[[{ label: 'Export' }, { label: 'Transfer', disabled: true }]]}
    />
  );
}
