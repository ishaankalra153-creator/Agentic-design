import { Button, Card, CardDescription, CardFooter, CardTitle } from '../../../src';

export default function Example() {
  return (
    <div className="grid">
      <Card>
        <CardTitle>Starter plan</CardTitle>
        <CardDescription>For small teams.</CardDescription>
        <CardFooter><Button variant="secondary">Choose Starter</Button></CardFooter>
      </Card>
      <Card variant="raised">
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Shared libraries and roles.</CardDescription>
        <CardFooter><Button>Choose Team</Button></CardFooter>
      </Card>
    </div>
  );
}
