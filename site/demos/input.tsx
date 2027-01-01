import { Input } from '../../src';

export default function Demo() {
  return (
    <div className="stack">
      <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com" description="We send receipts here." />
      <Input label="Project name" error="Enter a project name." />
      <Input label="Workspace ID" defaultValue="ws-2041" disabled />
    </div>
  );
}
