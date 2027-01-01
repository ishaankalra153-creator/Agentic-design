import { Alert, Button } from '../../../src';

export default function Example() {
  return (
    <Alert variant="warning" title="Storage almost full" action={<Button size="sm" variant="secondary">Manage</Button>}>
      You have used 9.4 of 10 GB.
    </Alert>
  );
}
