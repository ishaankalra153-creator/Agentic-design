import { Tabs } from '../../src';

export default function Demo() {
  return (
    <Tabs
      aria-label="Project sections"
      items={[
        { value: 'overview', label: 'Overview', content: 'A summary of the project.' },
        { value: 'activity', label: 'Activity', content: 'Recent changes.' },
        { value: 'settings', label: 'Settings', content: 'Project preferences.' },
        { value: 'billing', label: 'Billing', content: '', disabled: true },
      ]}
    />
  );
}
