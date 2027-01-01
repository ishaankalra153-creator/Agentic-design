import { Tabs } from '../../../src';

export default function Example() {
  const items = [
    { value: 'overview', label: 'Overview', content: 'A summary of the project.' },
    { value: 'activity', label: 'Activity', content: 'Recent changes.' },
    { value: 'billing', label: 'Billing', content: '', disabled: true },
  ];
  return (
    <Tabs aria-label="Project sections" items={items} />
  );
}
