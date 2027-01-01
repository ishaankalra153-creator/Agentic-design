import { NumberField } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <NumberField label="Budget" defaultValue={2500} step={100} min={0} format={{ style: 'currency', currency: 'INR', maximumFractionDigits: 0 }} />
      <NumberField label="Discount" defaultValue={0.15} step={0.05} min={0} max={1} format={{ style: 'percent' }} />
    </div>
  );
}
