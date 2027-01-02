import { useState } from 'react';
import { Button, Dialog, DialogClose, Input, Select, Textarea } from '../../../src';
import { PlusIcon } from '../../../src/utils/icons';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Mobile app · Sprint 14</span><span className="muted small">2 issues open</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Offline receipts fail to open</span><span className="muted small">MOB-412 · Marcus Chen</span></span><span className="num">5 pts</span></li>
        <li className="item"><span className="item-main"><span className="item-title">Fare breakdown on summary</span><span className="muted small">MOB-398 · Elena Voss</span></span><span className="num">3 pts</span></li>
      </ul>
      <div className="app-foot">
        <Dialog
          open={open}
          onOpenChange={setOpen}
          trigger={<Button iconStart={<PlusIcon />}>New issue</Button>}
          title="New issue"
          description="Mobile app · Sprint 14"
          footer={<><DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose><Button disabled={!title.trim()} onClick={() => setOpen(false)}>Create issue</Button></>}
        >
          <Input label="Title" value={title} onValueChange={setTitle} placeholder="What needs doing?" />
          <Textarea label="Details (optional)" rows={3} />
          <Select label="Priority" defaultValue="medium" options={[{ value: 'urgent', label: 'Urgent' }, { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' }]} />
        </Dialog>
      </div>
    </div>
  );
}
