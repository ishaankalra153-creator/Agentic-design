import { Button, Card, CardDescription, CardFooter, CardHeader, CardTitle, Input, Switch } from '../../../src';

export default function Example() {
  return (
    <div className="narrow">
      <Card>
        <CardHeader>
          <CardTitle>Booking approvals</CardTitle>
          <CardDescription>Applies to everyone in Wayfare Labs.</CardDescription>
        </CardHeader>
        <Input label="Approve automatically under" prefix="$" defaultValue="800" inputMode="numeric" />
        <Switch side="end" label="Require a reason above the limit" defaultChecked />
        <CardFooter><Button size="sm">Save changes</Button><Button size="sm" variant="ghost">Discard</Button></CardFooter>
      </Card>
    </div>
  );
}
