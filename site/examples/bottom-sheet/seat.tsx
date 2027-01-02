import { BottomSheet, BottomSheetClose, Button, RadioGroup } from '../../../src';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Check-in open</span><span className="muted small">TP 1904 · departs in 22 hours</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Priya Raman</span><span className="muted small">No seat chosen</span></span><span className="num">—</span></li>
        <li className="item"><span className="item-main"><span className="item-title">Marcus Chen</span><span className="muted small">Seat 14D</span></span><span className="num">14D</span></li>
      </ul>
      <div className="app-foot">
        <div className="cluster">
          {(['ios', 'android'] as const).map((os) => (
            <BottomSheet key={os} platform={os} title="Choose a seat" description="TP 1904 · Bengaluru to Lisbon"
              trigger={<Button variant="secondary">{os === 'ios' ? 'iOS' : 'Android'} seat sheet</Button>}
              action={<BottomSheetClose render={<Button size="sm" />}>Done</BottomSheetClose>}>
              <RadioGroup variant="card" label="Seat" defaultValue="14c" options={[{ value: '14c', label: '14C · Aisle', meta: 'Free' }, { value: '2a', label: '2A · Extra legroom', meta: '$45' }]} />
            </BottomSheet>
          ))}
        </div>
      </div>
    </div>
  );
}
