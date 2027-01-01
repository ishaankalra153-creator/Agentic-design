import { Button } from '../../../src';

export default function Example() {
  return (
    <div className="row">
      <Button>Publish</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete page</Button>
    </div>
  );
}
