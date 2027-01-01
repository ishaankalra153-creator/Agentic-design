import { AlertDialog, Button } from '../../../src';

export default function Example() {
  return (
    <div className="row">
      {(['ios', 'android'] as const).map((os) => (
        <AlertDialog
          key={os}
          platform={os}
          title="Delete draft?"
          message="This cannot be undone."
          trigger={<Button variant="secondary">{os} alert</Button>}
          actions={[{ label: 'Delete', role: 'destructive' }, { label: 'Cancel', role: 'cancel' }]}
        />
      ))}
    </div>
  );
}
