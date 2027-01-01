import { Textarea } from '../../../src';

export default function Example() {
  return (
    <div className="stack">
      <Textarea label="Feedback" placeholder="What should we improve?" description="A few sentences is plenty." />
      <Textarea label="Reason" error="Tell us why you are cancelling." rows={3} />
      <Textarea label="Archived note" defaultValue="Read only for now." disabled rows={2} />
    </div>
  );
}
