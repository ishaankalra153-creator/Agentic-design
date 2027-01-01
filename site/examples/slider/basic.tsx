import { Slider } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Slider label="Volume" defaultValue={40} />
      <Slider label="Budget" min={0} max={5000} step={100} defaultValue={1200} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} />
      <Slider label="Locked" defaultValue={70} disabled />
    </div>
  );
}
