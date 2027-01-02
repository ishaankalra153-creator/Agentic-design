import { Stat, StatGroup } from '../../../src';

export default function Example() {
  return (
    <StatGroup>
      <Stat label="Bookings" value="1,284" change="12% on last week" direction="up" tone="good" />
      <Stat label="Cancellations" value="38" change="4 fewer" direction="down" tone="good" />
      <Stat label="Average reply" value="2h 10m" change="25m slower" direction="up" tone="bad" />
    </StatGroup>
  );
}
