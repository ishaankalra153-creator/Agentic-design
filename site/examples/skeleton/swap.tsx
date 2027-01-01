import { useState } from 'react';
import { Avatar, Button, Skeleton } from '../../../src';

export default function Example() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="stack" aria-busy={loading}>
      <div className="row">
        {loading ? <Skeleton shape="circle" /> : <Avatar name="Asha Rao" />}
        {loading ? <Skeleton width="8rem" /> : <span>Asha Rao</span>}
      </div>
      <Button variant="secondary" size="sm" onClick={() => setLoading(!loading)}>
        {loading ? 'Show content' : 'Show loading'}
      </Button>
    </div>
  );
}
