import { Button, Dialog, DialogClose, Menu, Popover, Tooltip } from '../../../src';

export default function Overlays() {
  return (
    <div className="row">
      <Tooltip content="Adds a line of help"><Button variant="secondary">Tooltip</Button></Tooltip>
      <Popover trigger={<Button variant="secondary">Popover</Button>} title="Storage">4 of 10 GB used.</Popover>
      <Menu trigger={<Button variant="secondary">Menu</Button>} groups={[[{ label: 'Duplicate' }, { label: 'Archive' }]]} />
      <Dialog
        title="Delete project?"
        description="This removes 14 files. It cannot be undone."
        trigger={<Button variant="destructive">Dialog</Button>}
        footer={
          <>
            <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
            <DialogClose render={<Button variant="destructive" />}>Delete project</DialogClose>
          </>
        }
      />
    </div>
  );
}
