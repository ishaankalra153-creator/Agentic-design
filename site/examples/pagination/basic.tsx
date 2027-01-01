import { useState } from 'react';
import { Pagination } from '../../../src';

export default function Example() {
  const [page, setPage] = useState(1);
  return (
    <Pagination page={page} pageCount={12} onPageChange={setPage} />
  );
}
