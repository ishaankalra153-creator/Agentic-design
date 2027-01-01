import { ActionSheet, Button } from '../../../src';

const actions = [{ label: 'Share' }, { label: 'Duplicate' }, { label: 'Move', disabled: true }, { label: 'Delete photo', destructive: true }];

export default function Example() {
  return (
    <div className="row">
      {(['ios', 'android'] as const).map((os) => (
        <ActionSheet key={os} platform={os} title="Beach.jpg" message="Added yesterday." actions={actions} trigger={<Button variant="secondary">{os} actions</Button>} />
      ))}
    </div>
  );
}
