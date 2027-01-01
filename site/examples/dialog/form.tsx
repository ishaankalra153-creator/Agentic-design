import { useState } from 'react';
import { Button, Dialog, DialogClose, Input } from '../../../src';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Website');
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button variant="secondary">Rename project</Button>}
      title="Rename project"
      footer={
        <>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <Button disabled={!name.trim()} onClick={() => setOpen(false)}>Rename</Button>
        </>
      }
    >
      <Input label="Project name" value={name} onValueChange={setName} />
    </Dialog>
  );
}
