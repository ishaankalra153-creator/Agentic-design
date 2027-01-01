import { Fab, ListGroup, ListRow } from '../../../src';
import { PlusIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="phone">
      <ListGroup header="March expenses">
        <ListRow title="Team dinner" subtitle="12 Mar" trailing="$218" />
        <ListRow title="Taxi to airport" subtitle="11 Mar" trailing="$34" />
      </ListGroup>
      <div className="fab-dock"><Fab extended icon={<PlusIcon />} label="Add expense" /></div>
    </div>
  );
}
