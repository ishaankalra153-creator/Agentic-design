import { Card, Skeleton } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="sm">
      <Card aria-busy="true" aria-label="Loading hotel">
        <Skeleton shape="block" width="100%" height="8rem" />
        <Skeleton width="55%" />
        <Skeleton lines={3} />
        <Skeleton shape="block" width="7rem" height="2rem" />
      </Card>
    </div>
  );
}
