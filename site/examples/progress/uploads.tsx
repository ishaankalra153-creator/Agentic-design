import { Button, Progress } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">Travel documents</span><Button size="sm" variant="secondary">Add file</Button></div>
      <div className="app-body">
        <Progress label="passport-priya.pdf · uploaded" value={100} tone="success" />
        <Progress label="visa-letter.pdf · uploading" value={64} />
        <Progress label="insurance-scan.heic · failed, unsupported format" value={18} tone="destructive" />
        <Progress label="Checking receipts" value={null} size="sm" />
      </div>
    </div>
  );
}
