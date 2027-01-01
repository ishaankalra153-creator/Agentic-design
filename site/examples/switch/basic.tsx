import { Switch } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Switch label="Notifications" defaultChecked />
      <Switch label="Compact layout" />
      <Switch label="Managed by your admin" disabled />
    </div>
  );
}
