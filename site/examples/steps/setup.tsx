import { useState } from 'react';
import { Button, Steps } from '../../../src';

const items = [
  { title: 'Create a workspace', description: 'Name it after your team.' },
  { title: 'Invite your team', description: 'They join with their work email.' },
  { title: 'Connect a repository', description: 'We open a pull request with the setup.' },
];

export default function Example() {
  const [current, setCurrent] = useState(1);
  return (
    <div className="col">
      <Steps items={items} current={current} />
      <div className="cluster">
        <Button variant="secondary" disabled={current === 0} onClick={() => setCurrent(current - 1)}>Back</Button>
        <Button disabled={current === items.length} onClick={() => setCurrent(current + 1)}>Continue</Button>
      </div>
    </div>
  );
}
