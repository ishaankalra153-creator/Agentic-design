import { Accordion } from '../../../src';

const items = [
  { value: 'git', title: 'Can I skip connecting a repository?', content: 'Yes. We create a private one for you, and you can connect yours later.' },
  { value: 'preview', title: 'Do previews update on every push?', content: 'Each push to a branch builds a new preview.' },
  { value: 'domain', title: 'Can I use my own domain?', content: 'Add it in settings, then point a CNAME record at us.' },
];

export default function Example() {
  return (
    <div className="col">
      <Accordion items={items} variant="separate" side="start" defaultValue={['git']} />
      <Accordion items={items} variant="plain" indicator="plus" size="sm" />
    </div>
  );
}
