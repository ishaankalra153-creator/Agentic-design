import { Button, Divider } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <Button fullWidth>Continue with email</Button>
      <Divider label="or" />
      <Button variant="secondary" fullWidth>Continue with SSO</Button>
      <Divider label="Earlier" align="start" variant="dashed" />
      <div className="cluster">
        <span>Docs</span><Divider orientation="vertical" /><span>API</span><Divider orientation="vertical" /><span>Changelog</span>
      </div>
    </div>
  );
}
