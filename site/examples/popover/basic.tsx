import { Button, Input, Popover, PopoverClose } from '../../../src';

export default function Example() {
  return (
    <Popover
      trigger={<Button variant="secondary">Rename</Button>}
      title="Rename project"
      description="Shown to everyone on the team."
    >
      <Input label="Name" defaultValue="Website" />
      <PopoverClose render={<Button size="sm" />}>Save</PopoverClose>
    </Popover>
  );
}
