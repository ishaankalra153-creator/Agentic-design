import { Accordion, Badge } from '../../../src';

export default function Example() {
  return (
    <div className="narrow">
      <Accordion defaultValue={['bags']} items={[
        { value: 'bags', title: 'Baggage', meta: '1 × 23 kg', content: 'One cabin bag and one checked bag per traveller. Extra bags cost $35 each way.' },
        { value: 'change', title: 'Changes and refunds', meta: <Badge size="sm" variant="success">Free once</Badge>, content: 'Change dates once without a fee up to 24 hours before departure.' },
        { value: 'visa', title: 'Visa and entry', content: 'Check your passport is valid for six months after return.' },
        { value: 'lounge', title: 'Lounge access', meta: 'Not included', content: '', disabled: true },
      ]} />
    </div>
  );
}
