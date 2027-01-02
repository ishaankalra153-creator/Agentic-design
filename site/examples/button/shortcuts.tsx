import { Button } from '../../../src';

export default function Example() {
  return (
    <div className="cluster">
      <Button shortcut={['⌘', '↵']}>Publish</Button>
      <Button variant="secondary" shortcut={['⌘', 'S']}>Save draft</Button>
      <Button variant="tertiary">Duplicate</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete page</Button>
    </div>
  );
}
