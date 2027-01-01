import { DatePicker } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <DatePicker platform="android" label="Delivery" min={new Date(2027, 0, 10)} max={new Date(2027, 1, 20)} />
      <DatePicker label="Disabled" disabled />
    </div>
  );
}
