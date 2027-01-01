import { AlertDialog, Button } from '../../../src';

export default function Example() {
  return (
    <AlertDialog
      title="Save changes?"
      message="You edited this note."
      trigger={<Button variant="secondary">Three choices</Button>}
      actions={[{ label: 'Save' }, { label: 'Discard', role: 'destructive' }, { label: 'Cancel', role: 'cancel' }]}
    />
  );
}
