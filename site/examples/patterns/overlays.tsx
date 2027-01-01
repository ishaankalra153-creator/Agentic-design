import { Badge, Button, Dialog, DialogClose, Menu, Popover, Tooltip } from '../../../src';
import { InfoIcon, MoreIcon } from '../../../src/utils/icons';

export default function Overlays() {
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Checkout redesign</span><span className="muted small">14 files · updated today</span></div>
        <div className="cluster">
          {/* Tooltip: names an icon button */}
          <Tooltip content="About this project">
            <Button size="sm" variant="ghost" iconOnly iconStart={<InfoIcon />} aria-label="About this project" />
          </Tooltip>
          {/* Popover: detail on request */}
          <Popover trigger={<Button size="sm" variant="secondary">Storage</Button>} title="Storage" description="4 of 10 GB used by this project.">
            <Badge variant="success" dot>Within plan</Badge>
          </Popover>
          {/* Menu: a list of commands */}
          <Menu align="end" trigger={<Button size="sm" variant="secondary" iconOnly iconStart={<MoreIcon />} aria-label="Project actions" />} groups={[[{ label: 'Duplicate' }, { label: 'Archive' }]]} />
        </div>
      </div>
      <div className="app-foot">
        <span className="muted small">Deleting removes the project for everyone.</span>
        {/* Dialog: a decision before something irreversible */}
        <Dialog
          title="Delete project?"
          description="This removes 14 files. It cannot be undone."
          trigger={<Button size="sm" variant="destructive">Delete project</Button>}
          footer={
            <>
              <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
              <DialogClose render={<Button variant="destructive" />}>Delete project</DialogClose>
            </>
          }
        />
      </div>
    </div>
  );
}
