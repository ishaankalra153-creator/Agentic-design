import { TimePicker } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <TimePicker platform="ios" label="Reminder, iOS" defaultValue="08:30" />
      <TimePicker platform="android" label="Reminder, Android" minuteStep={15} />
    </div>
  );
}
