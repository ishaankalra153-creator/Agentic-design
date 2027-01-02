import { useState } from 'react';
import { Avatar, Badge, Button, Skeleton } from '../../../src';

export default function Example() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Arrivals today</span><Button size="sm" variant="secondary" onClick={() => setLoading(!loading)}>{loading ? 'Show data' : 'Show loading'}</Button></div>
      <ul className="items" aria-busy={loading}>
        {['Priya Raman', 'Marcus Chen', 'Elena Voss'].map((name) => (
          <li className="item" key={name}>
            {loading ? <Skeleton shape="circle" width="2rem" /> : <Avatar name={name} />}
            <span className="item-main">{loading ? <Skeleton lines={2} width="60%" /> : <><span className="item-title">{name}</span><span className="muted small">TP 1904 · 14:20</span></>}</span>
            {loading ? <Skeleton shape="block" width="4rem" height="1.25rem" /> : <Badge variant="success" dot>Landed</Badge>}
          </li>
        ))}
      </ul>
    </div>
  );
}
