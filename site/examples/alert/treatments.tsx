import { Alert, Button } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <Alert variant="warning" title="Your trial ends in 3 days" action={<><Button size="sm">Upgrade</Button><Button size="sm" variant="ghost">Compare plans</Button></>}>
        Projects stay readable, but publishing pauses.
      </Alert>
      <Alert variant="info" loading title="Importing 240 pages">You can leave this screen. We will email you when it is done.</Alert>
      <Alert layout="banner" variant="destructive" title="The last deployment failed" />
    </div>
  );
}
