import { Checkbox } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Checkbox label="Share usage data" />
      <Checkbox label="Email me about updates" defaultChecked />
      <Checkbox label="Some pages selected" indeterminate />
      <Checkbox label="Managed by your admin" disabled />
    </div>
  );
}
