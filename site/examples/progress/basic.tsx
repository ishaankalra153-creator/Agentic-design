import { Progress } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Progress label="Uploading" value={64} />
      <Progress label="Storage" value={7.2} max={10} format={{ style: 'unit', unit: 'gigabyte' }} />
    </div>
  );
}
