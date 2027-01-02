import { Slider } from '../../../src';

export default function Example() {
  return (
    <div className="narrow col">
      <Slider label="Longest layover (hours)" max={12} defaultValue={4} />
      <Slider label="Distance from venue (km)" max={20} defaultValue={3} />
      <Slider label="Carbon budget, set by your workspace" defaultValue={60} disabled />
    </div>
  );
}
