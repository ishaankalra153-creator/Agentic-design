import { Button, Menu } from '../../../src';
import { LinkIcon, MoreIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="app">
      <div className="item">
        <span className="id">MOB-398</span>
        <span className="item-main"><span className="item-title">Fare breakdown on trip summary</span></span>
        <Menu
          align="end"
          trigger={<Button size="sm" variant="ghost" iconOnly iconStart={<MoreIcon />} aria-label="Actions for MOB-398" />}
          groups={[
            [{ label: 'Copy link', icon: <LinkIcon />, shortcut: '⌘L' }, { label: 'Duplicate', shortcut: '⌘D' }, { label: 'Move to project', disabled: true, description: 'Needs project access' }],
            [{ label: 'Delete issue', variant: 'destructive' }],
          ]}
        />
      </div>
    </div>
  );
}
