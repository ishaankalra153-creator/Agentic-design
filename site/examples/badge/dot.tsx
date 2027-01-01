import { Badge } from '../../../src';

export default function Example() {
  return (
    <div className="row">
      <Badge variant="success" dot>Online</Badge>
      <Badge variant="warning" dot>Degraded</Badge>
      <Badge dot>Offline</Badge>
    </div>
  );
}
