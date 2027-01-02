import { Button, Checkbox, Drawer, DrawerClose, Slider } from '../../../src';
import { FilterIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Stays in Lisbon</span><span className="muted small">14–18 Mar · 6 guests</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Alfama Rooms</span><span className="muted small">8 min to the venue</span></span><span className="num">$96</span></li>
        <li className="item"><span className="item-main"><span className="item-title">Hotel Avenida</span><span className="muted small">12 min to the venue</span></span><span className="num">$142</span></li>
      </ul>
      <div className="app-foot">
        <div className="cluster">
          {(['right', 'bottom'] as const).map((side) => (
            <Drawer key={side} side={side} size="sm" title="Filter stays" trigger={<Button variant="secondary" iconStart={<FilterIcon />}>Filters ({side})</Button>} footer={<><DrawerClose render={<Button variant="ghost" />}>Reset</DrawerClose><DrawerClose render={<Button />}>Show 24 stays</DrawerClose></>}>
              <Slider label="Nightly price" defaultValue={[60, 180]} max={400} />
              <Checkbox label="Breakfast included" defaultChecked />
              <Checkbox label="Free cancellation" />
            </Drawer>
          ))}
        </div>
      </div>
    </div>
  );
}
