import { Combobox } from '../../../src';

const names = ['Priya Raman', 'Marcus Chen', 'Elena Voss', 'Tomás Ortega', 'Aisha Bello', 'Wen Li'];

export default function Example() {
  return (
    <div className="narrow">
      <Combobox multiple label="Travellers" description="Everyone gets the itinerary by email." defaultValue={names.slice(0, 3)} options={names.map((n) => ({ value: n, label: n }))} />
    </div>
  );
}
