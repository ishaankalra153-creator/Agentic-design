import { Breadcrumb } from '../../../src';

export default function Example() {
  return (
    <Breadcrumb
      label="Collapsed trail"
      maxItems={3}
      onNavigate={() => {}}
      items={[
        { label: 'Home', href: '#home' },
        { label: 'Workspaces', href: '#w' },
        { label: 'Design', href: '#d' },
        { label: 'Libraries', href: '#l' },
        { label: 'Icons' },
      ]}
    />
  );
}
