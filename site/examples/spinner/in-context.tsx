import { Badge, Button, Spinner } from '../../../src';

export default function Example() {
  return (
    <div className="cluster">
      <Spinner size="lg" label="Loading report" />
      <Button variant="secondary" loading>Export</Button>
      <Badge loading variant="info">Deploying</Badge>
      <span className="cluster"><Spinner /> Checking availability</span>
    </div>
  );
}
