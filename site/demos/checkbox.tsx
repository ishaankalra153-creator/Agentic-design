import { Checkbox } from '../../src';

export default function Demo() {
  return (
    <div className="stack">
      <Checkbox label="Email me about updates" defaultChecked />
      <Checkbox label="Select all" indeterminate />
      <Checkbox label="Share usage data" />
      <Checkbox label="Managed by your admin" disabled />
    </div>
  );
}
