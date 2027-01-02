import { Chart } from '../../../src';

const series = [{ key: 'web', label: 'Web' }, { key: 'ios', label: 'iOS' }, { key: 'android', label: 'Android' }];
const data = [
  [4100, 2100, 1300], [4600, 2300, 1500], [5200, 2200, 1700], [2400, 1700, 900], [2100, 1600, 800], [5600, 2800, 1900], [6100, 3000, 2100],
].map(([web, ios, android], i) => ({ label: `${i + 5} Oct`, values: { web: web!, ios: ios!, android: android! } }));

export default function Example() {
  return <Chart title="Bookings by platform" series={series} data={data} />;
}
