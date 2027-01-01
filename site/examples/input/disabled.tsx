import { Input } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Input label="Workspace ID" defaultValue="ws-2041" disabled />
      <Input label="API endpoint" defaultValue="https://api.example.com" readOnly />
    </div>
  );
}
