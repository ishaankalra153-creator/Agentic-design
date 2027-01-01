import { SegmentedControl } from '../../../src';

export default function Example() {
  return (
    <SegmentedControl
      aria-label="Billing period"
      options={[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]}
    />
  );
}
