import { OTPInput } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <OTPInput label="Recovery code" type="alphanumeric" length={8} size="sm" separator />
      <OTPInput label="PIN" length={4} mask description="Use a number you can remember." />
      <OTPInput label="Code" defaultValue="4821" length={4} disabled />
    </div>
  );
}
