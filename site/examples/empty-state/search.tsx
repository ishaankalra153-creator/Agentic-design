import { Button, EmptyState } from '../../../src';

export default function Example() {
  return (
    <EmptyState size="sm" title="No results for “invoce”" description="Check the spelling or clear the filters." actions={<Button variant="secondary" size="sm">Clear filters</Button>} />
  );
}
