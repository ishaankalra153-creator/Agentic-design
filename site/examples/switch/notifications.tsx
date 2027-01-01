import { Switch } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">Notify me about</span></div>
      <div className="app-body">
        <Switch side="end" label="Gate and time changes" description="Push and text, any hour" defaultChecked />
        <Switch side="end" label="Approval requests" description="Email once a day" defaultChecked />
        <Switch side="end" label="Fare drops" description="For trips you have saved" />
        <Switch side="end" label="Security alerts" description="Required by your workspace" defaultChecked disabled />
      </div>
    </div>
  );
}
