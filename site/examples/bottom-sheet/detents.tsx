import { BottomSheet, Button } from '../../../src';

export default function Example() {
  return (
    <BottomSheet title="Nearby places" description="Drag the handle or press it to resize." detents={['medium', 'large']} trigger={<Button variant="secondary">Open at half height</Button>}>
      {Array.from({ length: 12 }, (_, i) => (
        <p key={i}>Place {i + 1}</p>
      ))}
    </BottomSheet>
  );
}
