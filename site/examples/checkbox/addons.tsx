import { Checkbox } from '../../../src';

export default function Example() {
  return (
    <div className="narrow col">
      <Checkbox variant="card" defaultChecked label="Flexible ticket · $48" description="Change dates once without a fee." />
      <Checkbox variant="card" label="Extra checked bag · $35" description="Up to 23 kg, each way." />
      <Checkbox variant="card" disabled label="Lounge access" description="Not offered at this airport." />
    </div>
  );
}
