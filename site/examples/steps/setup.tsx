import { useState } from 'react';
import { Button, Input, Steps } from '../../../src';

export default function Example() {
  const [current, setCurrent] = useState(1);
  const footer = (next: string) => (
    <div className="actions">
      {current > 0 && <Button variant="ghost" size="sm" onClick={() => setCurrent(current - 1)}>Back</Button>}
      <Button size="sm" onClick={() => setCurrent(current + 1)}>{next}</Button>
    </div>
  );
  const items = [
    { title: 'Create a workspace', description: 'Name it after your team.', content: <div className="col"><Input label="Workspace name" defaultValue="Northwind" />{footer('Create workspace')}</div> },
    { title: 'Invite your team', description: 'They join with their work email.', optional: true, content: <div className="col"><Input label="Work email" placeholder="name@northwind.co" />{footer('Send invite')}</div> },
    { title: 'Connect a repository', description: 'We open a pull request with the setup.', content: footer('Connect GitHub') },
  ];
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">Get started</span><span className="note">{Math.min(current, 3)} of 3 done</span></div>
      <div className="app-body">
        <Steps items={items} current={current} onStepSelect={setCurrent} />
        {current === items.length && <div className="actions"><Button variant="secondary" size="sm" onClick={() => setCurrent(0)}>Start again</Button></div>}
      </div>
    </div>
  );
}
