import { NumberField } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <NumberField label="Seats" defaultValue={5} min={1} max={50} description="Between 1 and 50." />
    </div>
  );
}
