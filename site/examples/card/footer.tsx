import { Button, Card, CardDescription, CardFooter, CardTitle } from '../../../src';

export default function Example() {
  return (
    <Card variant="raised">
      <CardTitle as="h3">Custom domain</CardTitle>
      <CardDescription>Serve the site from your own address.</CardDescription>
      <CardFooter>
        <Button size="sm">Add domain</Button>
      </CardFooter>
    </Card>
  );
}
