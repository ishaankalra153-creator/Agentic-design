import { useState } from 'react';
import { DateRangePicker, type DateRange } from '../../../src';

export default function Example() {
  const [range, setRange] = useState<DateRange | null>(null);
  const days = range ? Math.round((range.end.getTime() - range.start.getTime()) / 86_400_000) + 1 : 0;
  return (
    <div className="col">
      <DateRangePicker label="Report period" value={range} onValueChange={setRange} max={new Date()} />
      <span className="muted">{days ? `${days} days selected` : 'Nothing selected yet'}</span>
    </div>
  );
}
