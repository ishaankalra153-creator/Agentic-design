import { Badge, Button, Card, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../src';

export default function Example() {
  return (
    <div className="cols">
      <Card>
        <CardHeader action={<Badge variant="success">Lowest fare</Badge>}>
          <CardTitle>Saver · $612</CardTitle>
          <CardDescription>1 stop in Doha, 14 h 20 m</CardDescription>
        </CardHeader>
        <div className="cluster"><Badge appearance="outline">Cabin bag</Badge><Badge variant="destructive">No refunds</Badge></div>
        <CardFooter><Button variant="secondary">Select</Button></CardFooter>
      </Card>
      <Card selected>
        <CardHeader action={<Badge appearance="solid" variant="primary">Best value</Badge>}>
          <CardTitle>Flex · $742</CardTitle>
          <CardDescription>Direct, 11 h 05 m</CardDescription>
        </CardHeader>
        <div className="cluster"><Badge appearance="outline">Checked bag</Badge><Badge variant="warning">2 seats left</Badge></div>
        <CardFooter><Button>Selected</Button></CardFooter>
      </Card>
    </div>
  );
}
