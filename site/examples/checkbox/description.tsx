import { Checkbox } from '../../../src';

export default function Description() {
  return (
    <div className="stack">
      <Checkbox label="Product updates" description="About one email a month." defaultChecked />
      <Checkbox label="Research invitations" description="We ask you to try unreleased features." />
    </div>
  );
}
