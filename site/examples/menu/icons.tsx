import { Button, Menu } from '../../../src';

const Dot = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="2" /></svg>
);

export default function Icons() {
  return (
    <Menu
      trigger={<Button variant="secondary">Edit</Button>}
      groups={[
        [
          { label: 'Duplicate', icon: <Dot />, shortcut: '⌘D' },
          { label: 'Rename', icon: <Dot />, shortcut: 'F2' },
        ],
        [{ label: 'Delete', icon: <Dot />, shortcut: '⌫', variant: 'destructive' }],
      ]}
    />
  );
}
