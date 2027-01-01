import { Avatar, Badge, Button, Drawer, DrawerClose, Select, Textarea } from '../../../src';

export default function Example() {
  return (
    <div className="app">
      <div className="item">
        <span className="id">MOB-412</span>
        <span className="item-main"><span className="item-title">Offline receipts fail to open</span></span>
        <Drawer
          trigger={<Button size="sm" variant="secondary">Open</Button>}
          title="Offline receipts fail to open"
          description="MOB-412 · opened by Aisha Bello"
          footer={<><DrawerClose render={<Button variant="ghost" />}>Close</DrawerClose><DrawerClose render={<Button />}>Save</DrawerClose></>}
        >
          <div className="cluster"><Badge variant="destructive" appearance="solid">Blocker</Badge><Badge appearance="outline">Bug</Badge><Avatar name="Marcus Chen" size="sm" /><span className="muted small">Marcus Chen</span></div>
          <p>Receipts saved for offline use show a blank screen on Android 14 after the app restarts.</p>
          <Select label="Status" defaultValue="progress" options={[{ value: 'progress', label: 'In progress' }, { value: 'review', label: 'In review' }]} />
          <Textarea label="Comment" rows={3} />
        </Drawer>
      </div>
    </div>
  );
}
