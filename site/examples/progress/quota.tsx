import { Button, Progress } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md">
      <div className="app-body">
        <Progress label="Seats used (18 of 20)" value={18} max={20} tone="warning" />
        <Progress label="Storage (2.1 of 10 GB)" value={21} />
        <div className="spread"><span className="muted">2 seats left on Team.</span><Button size="sm">Add seats</Button></div>
      </div>
    </div>
  );
}
