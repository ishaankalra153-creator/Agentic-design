import { Button, TopBar } from '../../../src';

export default function Example() {
  return (
    <div className="phones">
      {(['ios', 'android'] as const).map((os) => (
        <div key={os} className="phone">
          <TopBar platform={os} title="Messages" onBack={() => {}} actions={<Button variant="ghost" size="sm">Edit</Button>} />
        </div>
      ))}
    </div>
  );
}
