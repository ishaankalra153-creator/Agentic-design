import { RadioGroup } from '../../../src';

export default function Example() {
  return (
    <div className="narrow">
      <RadioGroup label="Seat preference" error="Choose a seat preference to continue" options={[{ value: 'w', label: 'Window' }, { value: 'a', label: 'Aisle' }, { value: 'x', label: 'Extra legroom', description: 'Sold out on this flight', disabled: true }]} />
    </div>
  );
}
