import { Select } from '../../../src';

export default function Example() {
  return (
    <div className="narrow col">
      <Select label="Cabin class" defaultValue="economy" description="Company policy allows business on flights over 8 hours." options={[
        { value: 'economy', label: 'Economy', description: 'Included in policy' },
        { value: 'premium', label: 'Premium economy', description: 'About $320 more' },
        { value: 'business', label: 'Business', description: 'Needs approval' },
        { value: 'first', label: 'First', description: 'Not available on this route', disabled: true },
      ]} />
      <Select label="Cost centre" placeholder="Choose one" options={[{ value: 'd', label: 'Design' }]} error="Choose a cost centre before booking" />
    </div>
  );
}
