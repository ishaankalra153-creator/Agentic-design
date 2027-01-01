import { SearchBar } from '../../../src';

export default function Example() {
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone">
          <SearchBar platform={os} label={`Search, ${os}`} />
        </div>
      ))}
    </div>
  );
}
