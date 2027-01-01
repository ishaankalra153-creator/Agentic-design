import { Accordion } from '../../../src';

export default function Example() {
  return (
    <Accordion
      multiple
      items={[
        { value: 'a', title: 'Colour', content: 'OKLCH ramps and semantic roles.' },
        { value: 'b', title: 'Motion', content: 'Short, ease-out, and never on keyboard actions.' },
      ]}
    />
  );
}
