import { useState } from 'react';
import { Pagination } from '../../../src';

export default function Example() {
  const [page, setPage] = useState(3);
  return (
    <div className="app">
      <ul className="items">
        {[1, 2, 3].map((n) => <li className="item" key={n}><span className="item-main"><span className="item-title">Booking WF-{2400 + (page - 1) * 3 + n}</span></span><span className="muted small">Confirmed</span></li>)}
      </ul>
      <div className="app-foot"><span className="muted small">{(page - 1) * 3 + 1}–{page * 3} of 36</span><Pagination size="sm" page={page} pageCount={12} onPageChange={setPage} /></div>
    </div>
  );
}
