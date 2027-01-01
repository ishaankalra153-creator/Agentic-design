import { useState } from 'react';
import { Pagination } from '../../../src';

export default function Example() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(20);
  return (
    <div className="stack">
      <Pagination label="Short list" size="sm" page={a} pageCount={4} onPageChange={setA} />
      <Pagination label="Wide window" siblings={2} page={b} pageCount={40} onPageChange={setB} />
    </div>
  );
}
