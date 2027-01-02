import { AlertDialog, Button } from '../../../src';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Your flight</span><span className="muted small">Bengaluru → Lisbon</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">TP 1904</span><span className="muted small">14 Mar, 02:10 · Seat 14C</span></span><span className="num">$612</span></li>
      </ul>
      <div className="app-foot">
        <div className="cluster">
          {(['ios', 'android'] as const).map((os) => (
            <AlertDialog key={os} platform={os} title="Cancel this booking?" message="TP 1904 on 14 Mar. You will receive $612 credit, not a refund."
              trigger={<Button variant="secondary">{os === 'ios' ? 'iOS' : 'Android'}: cancel booking</Button>}
              actions={[{ label: 'Cancel booking', role: 'destructive' }, { label: 'Keep booking', role: 'cancel' }]} />
          ))}
        </div>
      </div>
    </div>
  );
}
