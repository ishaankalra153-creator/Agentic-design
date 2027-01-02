import { Steps } from '../../../src';

const checkout = [{ title: 'Trip' }, { title: 'Travellers' }, { title: 'Payment' }];
const guide = [{ title: 'Install', description: 'Add the package.' }, { title: 'Import the styles', description: 'Once, at the root.' }];

export default function Example() {
  return (
    <div className="col">
      <Steps items={checkout} current={1} orientation="horizontal" />
      <Steps items={guide} variant="cards" />
    </div>
  );
}
