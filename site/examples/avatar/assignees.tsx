import { AvatarGroup, Badge } from '../../../src';

const team = ['Priya Raman', 'Marcus Chen', 'Elena Voss', 'Tomás Ortega', 'Aisha Bello', 'Wen Li'].map((name) => ({ name }));

export default function Example() {
  return (
    <div className="app">
      <ul className="items">
        <li className="item"><span className="item-main"><span className="item-title">Checkout redesign</span><span className="muted small">Due 21 Mar</span></span><AvatarGroup label="Checkout redesign team" people={team} /><Badge variant="success" dot>On track</Badge></li>
        <li className="item"><span className="item-main"><span className="item-title">Loyalty programme</span><span className="muted small">Due 4 Apr</span></span><AvatarGroup label="Loyalty team" people={team.slice(0, 2)} /><Badge variant="warning" dot>At risk</Badge></li>
      </ul>
    </div>
  );
}
