import { Progress } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Progress label="Complete" value={100} tone="success" />
      <Progress label="Over quota" value={96} tone="destructive" />
      <Progress label="Small" value={40} size="sm" showValue={false} />
      <Progress label="Preparing export" value={null} />
    </div>
  );
}
