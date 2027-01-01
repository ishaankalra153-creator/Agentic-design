import { Button } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Button disabled>Invite member</Button>
      <span>Only admins can invite members.</span>
    </div>
  );
}
