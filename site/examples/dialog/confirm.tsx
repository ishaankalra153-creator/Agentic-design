import { Button, Dialog, DialogClose } from '../../../src';

export default function Example() {
  return (
    <Dialog
      trigger={<Button variant="destructive">Delete project</Button>}
      title="Delete project?"
      description="This removes the project and its files. It cannot be undone."
      footer={
        <>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <DialogClose render={<Button variant="destructive" />}>Delete project</DialogClose>
        </>
      }
    />
  );
}
