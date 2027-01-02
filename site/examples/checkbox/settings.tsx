import { Checkbox } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <Checkbox side="end" label="Production" description="Updates affect your live site." defaultChecked />
      <Checkbox side="end" label="Preview" description="Builds on every branch." />
      <Checkbox label="Send a weekly summary" hint="Optional" />
    </div>
  );
}
