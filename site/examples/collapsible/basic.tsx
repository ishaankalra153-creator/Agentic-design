import { Collapsible, Switch } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <Collapsible label="Advanced options">
        <div className="col">
          <Switch label="Index in search engines" defaultChecked />
          <Switch label="Require sign-in" />
        </div>
      </Collapsible>
      <Collapsible variant="card" label="Fare breakdown" end="$742">
        Base fare $612, checked bag $90, taxes $40.
      </Collapsible>
    </div>
  );
}
