import { TimePicker } from '../../../src';

export default function Example() {
  return (
    <div className="phone">
      <TimePicker label="Airport pickup" defaultValue="05:30" minuteStep={15} />
      <TimePicker label="Hotel check-in (fixed)" defaultValue="14:00" disabled />
    </div>
  );
}
