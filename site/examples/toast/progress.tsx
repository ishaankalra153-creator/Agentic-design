import { Button, useToast } from '../../../src';

export default function Example() {
  const { toast, update } = useToast();
  const exportReport = () => {
    const id = toast({ title: 'Preparing expense report', variant: 'loading', timeout: 0 });
    setTimeout(() => update(id, { title: 'Report ready', description: 'march-travel.csv, 48 rows', variant: 'success' }), 2200);
  };
  return <Button variant="secondary" onClick={exportReport}>Export March expenses</Button>;
}
