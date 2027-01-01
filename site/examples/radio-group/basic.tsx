import { RadioGroup } from '../../../src';

export default function Example() {
  return (
    <RadioGroup
      label="Plan"
      defaultValue="team"
      options={[
        { value: 'solo', label: 'Solo', description: 'One person, unlimited projects.' },
        { value: 'team', label: 'Team', description: 'Shared libraries and roles.' },
        { value: 'org', label: 'Organization', disabled: true },
      ]}
    />
  );
}
