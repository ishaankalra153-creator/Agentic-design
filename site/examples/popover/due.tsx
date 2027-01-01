import { Button, Input, Popover, PopoverClose, Switch } from '../../../src';
import { CalendarIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="app">
      <div className="item">
        <span className="item-main"><span className="item-title">Checkout redesign</span><span className="muted small">Owner: Elena Voss</span></span>
        <Popover trigger={<Button size="sm" variant="secondary" iconStart={<CalendarIcon />}>21 Mar</Button>} title="Due date" description="The team is reminded two days before." align="end">
          <Input size="sm" label="Date" defaultValue="21 Mar 2027" />
          <Switch size="sm" side="end" label="Remind the team" defaultChecked />
          <PopoverClose render={<Button size="sm" />}>Done</PopoverClose>
        </Popover>
      </div>
    </div>
  );
}
