import { Badge, Button, Input } from '../../../src';
import { FilterIcon, SearchIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="app">
      <div className="app-body">
        <Input size="sm" label="Search bookings" type="search" iconStart={<SearchIcon />} placeholder="Traveller, city or reference" />
        <div className="cluster"><Button size="sm" variant="secondary" iconStart={<FilterIcon />}>Filters</Button><Badge>Status: held</Badge><Badge>March</Badge></div>
      </div>
    </div>
  );
}
