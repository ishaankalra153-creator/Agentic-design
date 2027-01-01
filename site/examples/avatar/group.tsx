import { Avatar, Badge } from '../../../src';

export default function Example() {
  return (
    <div className="row">
      <Avatar name="Dev Mehta" />
      <span>Dev Mehta</span>
      <Badge variant="primary">Owner</Badge>
    </div>
  );
}
