import { Button, Steps } from '../../../src';

const release = [
  { title: 'Build', description: 'Finished in 1 min 58 s.' },
  { title: 'Tests', description: '2 of 214 failed in checkout.', status: 'error' as const, content: <div className="actions"><Button variant="ghost" size="sm">View log</Button><Button variant="secondary" size="sm">Retry tests</Button></div> },
  { title: 'Deploy', description: 'Waits for tests to pass.' },
];
const running = [{ title: 'Upload', description: '48 files.' }, { title: 'Index', description: 'About a minute left.', status: 'loading' as const }, { title: 'Publish' }];
const guide = [{ title: 'Install the package', description: 'npm i agentic-design' }, { title: 'Import the styles', description: 'Once, at the root of the app.' }, { title: 'Render a component', description: 'Start with Button.' }];

export default function Example() {
  return (
    <div className="col wide">
      <div className="app" data-width="md"><div className="app-head"><span className="app-title">Release 4.2</span></div><div className="app-body"><Steps items={release} current={1} /></div></div>
      <div className="app" data-width="md"><div className="app-head"><span className="app-title">Importing help centre</span></div><div className="app-body"><Steps items={running} current={1} variant="cards" /></div></div>
      <div className="app" data-width="md"><div className="app-body"><Steps items={guide} variant="divided" /></div></div>
      <div className="app" data-width="sm"><div className="app-body"><Steps items={[{ title: 'Trip' }, { title: 'Travellers' }, { title: 'Payment' }]} current={1} variant="bar" aria-label="Booking progress" /></div></div>
    </div>
  );
}
