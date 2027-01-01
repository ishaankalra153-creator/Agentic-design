import { Button, Tooltip } from '../../../src';

export default function Example() {
  return (
    <div className="row">
      <Tooltip content="Copy link">
        <Button variant="secondary">Copy</Button>
      </Tooltip>
      <Tooltip content="Search" shortcut={['⌘', 'K']} side="bottom">
        <Button variant="secondary">Search</Button>
      </Tooltip>
    </div>
  );
}
