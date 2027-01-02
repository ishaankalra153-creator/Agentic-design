import { Button, Textarea } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">How was Hotel Avenida?</span></div>
      <div className="app-body"><Textarea label="Review for your team" showCount maxLength={280} defaultValue="Quiet rooms on the courtyard side. Ten minutes to the venue." /></div>
      <div className="app-foot"><span className="muted">Visible to Wayfare Labs</span><Button size="sm">Post review</Button></div>
    </div>
  );
}
