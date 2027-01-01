import { TopBar } from '../../../src';

export default function Example() {
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone">
          <TopBar platform={os} title="Library" subtitle="24 items" largeTitle />
        </div>
      ))}
    </div>
  );
}
