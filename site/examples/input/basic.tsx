import { Input } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Input label="Email" type="email" autoComplete="email" description="We send receipts here." />
    </div>
  );
}
