import { NumberField } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <NumberField label="Small" size="sm" defaultValue={2} />
      <NumberField label="Invalid" defaultValue={0} error="Add at least one seat." />
      <NumberField label="Disabled" defaultValue={3} disabled />
    </div>
  );
}
