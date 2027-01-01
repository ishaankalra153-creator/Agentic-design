import { Button } from '../../../src';

export default function Example() {
  return (
    <Button variant="secondary" nativeButton={false} render={<a href="https://base-ui.com/" />}>
      Open Base UI
    </Button>
  );
}
