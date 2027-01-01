import { Badge } from '../../../src';

export default function Example() {
  return (
    <div className="row">
      <Badge>Draft</Badge>
      <Badge variant="primary">In review</Badge>
      <Badge variant="success">Published</Badge>
      <Badge variant="warning">Expiring</Badge>
      <Badge variant="destructive">Failed</Badge>
    </div>
  );
}
