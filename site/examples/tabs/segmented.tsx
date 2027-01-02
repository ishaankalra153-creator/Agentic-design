import { Tabs } from '../../../src';
import { CalendarIcon, LinkIcon } from '../../../src/utils/icons';

export default function Example() {
  return (
    <div className="narrow">
      <Tabs variant="segmented" aria-label="Itinerary view" items={[
        { value: 'days', label: 'Days', icon: <CalendarIcon />, content: 'Tue: fly to Lisbon. Wed–Thu: offsite. Fri: return.' },
        { value: 'docs', label: 'Documents', icon: <LinkIcon />, content: '6 boarding passes, 3 hotel confirmations.' },
      ]} />
    </div>
  );
}
