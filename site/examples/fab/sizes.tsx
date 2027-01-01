import { Fab } from '../../../src';
import { PlusIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="cluster">
      <Fab icon={<PlusIcon />} label="New trip" />
      <Fab icon={<PlusIcon />} label="New trip" size="lg" />
      <Fab icon={<PlusIcon />} label="New trip" extended />
    </div>
  );
}
