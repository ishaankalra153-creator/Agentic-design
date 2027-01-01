import { Button } from '../../../src';
import { PlusIcon } from '../../../src/utils/icons';

const variants = ['primary', 'secondary', 'ghost', 'destructive'] as const;

export default function Example() {
  return (
    <div className="col">
      {variants.map((variant) => (
        <div className="cluster" key={variant}>
          <Button variant={variant} size="sm">Small</Button>
          <Button variant={variant}>Medium</Button>
          <Button variant={variant} size="lg">Large</Button>
          <Button variant={variant} iconStart={<PlusIcon />}>Icon</Button>
          <Button variant={variant} iconOnly iconStart={<PlusIcon />} aria-label="Add" />
          <Button variant={variant} loading>Saving</Button>
          <Button variant={variant} disabled>Disabled</Button>
        </div>
      ))}
    </div>
  );
}
