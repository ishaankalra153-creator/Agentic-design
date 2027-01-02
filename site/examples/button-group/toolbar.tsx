import { BackIcon, Button, ButtonGroup, ChevronIcon, Menu } from '../../../src';

export default function Example() {
  return (
    <div className="cluster">
      <ButtonGroup label="Pages">
        <Button variant="secondary" iconOnly aria-label="Previous page" iconStart={<BackIcon />} />
        <Button variant="secondary">Page 2 of 9</Button>
        <Button variant="secondary" iconOnly aria-label="Next page" iconStart={<BackIcon style={{ transform: 'rotate(180deg)' }} />} />
      </ButtonGroup>
      <ButtonGroup label="Publish">
        <Button>Publish</Button>
        <Menu align="end" trigger={<Button iconOnly aria-label="Publishing options" iconStart={<ChevronIcon />} />} groups={[[{ label: 'Schedule' }, { label: 'Save as draft' }]]} />
      </ButtonGroup>
    </div>
  );
}
