import { RadioGroup } from '../../../src';

export default function Example() {
  return (
    <div className="narrow">
      <RadioGroup variant="card" orientation="horizontal" label="Billing" defaultValue="year" description="You can change this at renewal." options={[{ value: 'month', label: 'Monthly', meta: '$14' }, { value: 'year', label: 'Yearly', meta: '$12' }]} />
    </div>
  );
}
