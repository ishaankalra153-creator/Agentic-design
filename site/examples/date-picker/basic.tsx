import { DatePicker } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <DatePicker platform="ios" label="Start, iOS" defaultValue={new Date(2027, 0, 15)} />
      <DatePicker platform="android" label="Start, Android" defaultValue={new Date(2027, 0, 15)} />
    </div>
  );
}
