import { Input } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md">
      <div className="app-body">
        <Input label="Workspace URL" prefix="wayfare.app/" defaultValue="wayfare-labs" description="Changing this breaks existing links." />
        <Input label="Nightly hotel limit" prefix="$" suffix="USD" inputMode="numeric" defaultValue="220" />
        <Input label="Billing country" disabled defaultValue="India" description="Set by your contract. Contact support to change it." />
      </div>
    </div>
  );
}
