import { Rating } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md"><div className="app-body">
      <Rating label="How was your stay?" />
      <div className="row"><Rating label="Average rating" value={4.2} readOnly /><span className="muted">4.2 · 128 reviews</span></div>
    </div></div>
  );
}
