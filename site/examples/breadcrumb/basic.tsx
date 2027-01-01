import { Breadcrumb } from '../../../src';

export default function Example() {
  return (
    <Breadcrumb items={[{ label: 'Home', href: '#home' }, { label: 'Projects', href: '#projects' }, { label: 'Website redesign' }]} />
  );
}
