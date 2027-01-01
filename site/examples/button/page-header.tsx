import { Button, Menu } from '../../../src';
import { FilterIcon, MoreIcon, PlusIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head">
        <div className="col">
          <span className="app-title">Mobile app · Sprint 14</span>
          <span className="muted small">18 issues · ends Friday</span>
        </div>
        <div className="cluster">
          <Button size="sm" variant="ghost" iconStart={<FilterIcon />}>Filter</Button>
          <Button size="sm" iconStart={<PlusIcon />}>New issue</Button>
          <Menu
            align="end"
            trigger={<Button size="sm" variant="secondary" iconOnly iconStart={<MoreIcon />} aria-label="Sprint options" />}
            groups={[[{ label: 'Edit sprint' }, { label: 'Copy link' }], [{ label: 'Close sprint', variant: 'destructive' }]]}
          />
        </div>
      </div>
    </div>
  );
}
