import { Button, Drawer } from '../../../src';

export default function Example() {
  return (
    <div className="row">
      {(['left', 'right', 'bottom'] as const).map((side) => (
        <Drawer key={side} side={side} title={`From the ${side}`} description="Swipe back toward the edge, or press Escape." trigger={<Button variant="secondary">{side}</Button>} />
      ))}
    </div>
  );
}
