import { Alert } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Alert title="A new version is available">Reload to get it.</Alert>
      <Alert variant="success" title="Domain verified" />
      <Alert variant="warning" title="Your trial ends in 3 days">Add a payment method to keep your projects.</Alert>
      <Alert variant="destructive" title="Deploy failed">The build ran out of memory.</Alert>
    </div>
  );
}
