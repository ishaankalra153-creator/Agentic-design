import { Switch } from '../../../src';

export default function Example() {
  return (
    <div className="cols">
      {(['md', 'sm'] as const).map((size) => (
        <div className="col" key={size}>
          <Switch size={size} label="Off" />
          <Switch size={size} label="On" defaultChecked />
          <Switch size={size} label="Saving" defaultChecked loading />
          <Switch size={size} label="Disabled, off" disabled />
          <Switch size={size} label="Disabled, on" disabled defaultChecked />
        </div>
      ))}
    </div>
  );
}
