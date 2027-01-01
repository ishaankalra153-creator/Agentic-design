import { Button, Drawer, DrawerClose, Input, Textarea } from '../../../src';

export default function Example() {
  return (
    <Drawer
      trigger={<Button variant="secondary">Edit profile</Button>}
      title="Edit profile"
      description="Visible to your team."
      footer={
        <>
          <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
          <DrawerClose render={<Button />}>Save changes</DrawerClose>
        </>
      }
    >
      <Input label="Name" defaultValue="Asha Rao" />
      <Textarea label="Bio" rows={4} />
    </Drawer>
  );
}
