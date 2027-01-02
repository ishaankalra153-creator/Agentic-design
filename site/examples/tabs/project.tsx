import { Avatar, Badge, Tabs } from '../../../src';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Checkout redesign</span><Badge variant="success" dot>On track</Badge></div>
      <div className="app-body">
        <Tabs aria-label="Project sections" items={[
          { value: 'overview', label: 'Overview', content: <p>Cut checkout from five steps to two before the spring campaign.</p> },
          { value: 'issues', label: 'Issues', count: 18, content: <p>12 done, 4 in progress, 2 blocked.</p> },
          { value: 'updates', label: 'Updates', count: 3, content: <div className="cluster"><Avatar name="Elena Voss" size="sm" /><span>Payments test passed on Friday.</span></div> },
          { value: 'budget', label: 'Budget', disabled: true, content: '' },
        ]} />
      </div>
    </div>
  );
}
