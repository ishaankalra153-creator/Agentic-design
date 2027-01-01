import { Skeleton } from '../../../src';

export default function Example() {
  return (
    <div className="stack" aria-busy="true">
      <div className="row">
        <Skeleton shape="circle" />
        <Skeleton width="10rem" />
      </div>
      <Skeleton lines={3} />
      <Skeleton shape="block" />
    </div>
  );
}
