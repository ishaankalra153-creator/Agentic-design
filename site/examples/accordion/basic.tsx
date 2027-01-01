import { Accordion } from '../../../src';

export default function Example() {
  return (
    <Accordion
      defaultValue={['billing']}
      items={[
        { value: 'billing', title: 'When am I billed?', content: 'On the first day of each month.' },
        { value: 'cancel', title: 'Can I cancel?', content: 'Yes, at any time from settings.' },
        { value: 'legacy', title: 'Legacy plans', content: '', disabled: true },
      ]}
    />
  );
}
