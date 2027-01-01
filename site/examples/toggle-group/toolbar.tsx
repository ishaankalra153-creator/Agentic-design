import { ToggleGroup } from '../../../src';
import { CalendarIcon, FilterIcon, LinkIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="cluster">
      <ToggleGroup multiple aria-label="Panels" defaultValue={['calendar']} options={[{ value: 'calendar', label: 'Calendar', icon: <CalendarIcon />, iconOnly: true }, { value: 'filters', label: 'Filters', icon: <FilterIcon />, iconOnly: true }, { value: 'links', label: 'Links', icon: <LinkIcon />, iconOnly: true, disabled: true }]} />
    </div>
  );
}
