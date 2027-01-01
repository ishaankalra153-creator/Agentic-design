import { Card, CardDescription, CardTitle, Switch } from '../../../src';

export default function Example() {
  return (
    <Card>
      <CardTitle>Preferences</CardTitle>
      <CardDescription>Applied immediately.</CardDescription>
      <Switch label="Weekly summary" defaultChecked />
    </Card>
  );
}
