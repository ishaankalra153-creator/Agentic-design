import { BottomSheet, Button, ListGroup, ListRow } from '../../../src';

const places = ['Time Out Market', 'Miradouro da Graça', 'LX Factory', 'Belém Tower', 'Fado in Alfama', 'MAAT museum'];

export default function Example() {
  return (
    <div className="app">
      <div className="app-head">
        <div className="col"><span className="app-title">Offsite venue</span><span className="muted small">Rua da Junqueira, Lisbon</span></div>
      </div>
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Day one</span><span className="muted small">Wed 15 Mar</span></span><span className="num">09:00</span></li>
      </ul>
      <div className="app-foot">
        <BottomSheet title="Near the venue" description="Within 20 minutes" detents={['medium', 'large']} trigger={<Button variant="secondary">Open at half height</Button>}>
          <ListGroup>{places.map((p, i) => <ListRow key={p} title={p} trailing={`${6 + i * 2} min`} />)}</ListGroup>
        </BottomSheet>
      </div>
    </div>
  );
}
