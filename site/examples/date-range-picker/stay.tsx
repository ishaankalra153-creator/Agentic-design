import { DateRangePicker } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <DateRangePicker label="Check in and out" presets={[]} min={new Date()} name="stay" />
    </div>
  );
}
