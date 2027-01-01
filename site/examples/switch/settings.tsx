import { Card, CardDescription, CardTitle, Switch } from '../../../src';

export default function Settings() {
  return (
    <Card>
      <CardTitle>Notifications</CardTitle>
      <CardDescription>Changes save as you make them.</CardDescription>
      <div className="settings">
        <Switch side="end" label="Email" description="Mentions and replies." defaultChecked />
        <Switch side="end" label="Push" description="On this device only." />
        <Switch side="end" label="Weekly digest" description="Managed by your workspace." defaultChecked disabled />
      </div>
    </Card>
  );
}
