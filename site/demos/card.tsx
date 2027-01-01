import { Button, Card, CardDescription, CardFooter, CardTitle } from '../../src';

export default function Demo() {
  return (
    <div className="grid">
      <Card>
        <CardTitle as="h2">Starter plan</CardTitle>
        <CardDescription>For small teams getting set up.</CardDescription>
        <CardFooter><Button variant="secondary">Choose Starter</Button></CardFooter>
      </Card>
      <Card variant="raised">
        <CardTitle as="h2">Team plan</CardTitle>
        <CardDescription>Shared libraries and roles.</CardDescription>
        <CardFooter><Button>Choose Team</Button></CardFooter>
      </Card>
    </div>
  );
}
