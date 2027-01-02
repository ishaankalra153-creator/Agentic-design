import { NumberField } from '../../../src';

export default function Example() {
  return (
    <div className="narrow col">
      <NumberField label="Daily meal allowance" defaultValue={65} step={5} min={0} format={{ style: 'currency', currency: 'USD' }} />
      <NumberField size="sm" label="Deposit" defaultValue={0.2} step={0.05} min={0} max={1} format={{ style: 'percent' }} />
      <NumberField label="Baggage weight" defaultValue={32} format={{ style: 'unit', unit: 'kilogram' }} error="Airline limit is 23 kg per bag" />
    </div>
  );
}
