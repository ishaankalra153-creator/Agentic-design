import { Button, Kbd } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <p>Press <Kbd keys={['⌘', 'K']} /> to search, or <Kbd>?</Kbd> to see every shortcut.</p>
      <div className="cluster">
        <Button shortcut={['⌘', '↵']}>Send reply</Button>
        <Button variant="secondary" shortcut={['C']}>New issue</Button>
      </div>
    </div>
  );
}
