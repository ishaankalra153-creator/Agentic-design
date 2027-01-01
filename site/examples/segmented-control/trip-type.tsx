import { Input, SegmentedControl } from '../../../src';

export default function Example() {
  return (
    <div className="narrow col">
      <SegmentedControl fullWidth aria-label="Trip type" options={[{ value: 'return', label: 'Return' }, { value: 'one', label: 'One way' }, { value: 'multi', label: 'Multi-city', disabled: true }]} />
      <Input label="Depart" defaultValue="14 Mar" />
    </div>
  );
}
