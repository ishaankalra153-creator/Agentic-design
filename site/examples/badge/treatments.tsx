import { Badge, CheckIcon } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <div className="cluster">
        <Badge variant="success">Passed</Badge>
        <Badge variant="info">Running</Badge>
        <Badge variant="warning">Needs review</Badge>
        <Badge variant="destructive">Failed</Badge>
        <Badge loading>Queued</Badge>
        <Badge appearance="dashed">Draft</Badge>
      </div>
      <div className="cluster">
        <Badge variant="success" appearance="surface">Live</Badge>
        <Badge variant="warning" appearance="surface">Degraded</Badge>
        <Badge variant="destructive" appearance="surface">Down</Badge>
        <Badge variant="success" aria-label="Verified" icon={<CheckIcon />} />
      </div>
      <div className="cluster">
        <Badge variant="violet">Research</Badge>
        <Badge variant="sky">Platform</Badge>
        <Badge variant="teal">Growth</Badge>
        <Badge variant="plum">Design</Badge>
        <Badge variant="crimson">Security</Badge>
        <Badge>General</Badge>
      </div>
      <p>The endpoint is <Badge size="inline" variant="warning">deprecated</Badge> and closes in June.</p>
    </div>
  );
}
