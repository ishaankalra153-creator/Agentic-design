import { Switch } from '../../../src';

export default function Sizes() {
  return (
    <div className="row">
      <Switch size="sm" label="Small" defaultChecked />
      <Switch label="Medium" defaultChecked />
    </div>
  );
}
