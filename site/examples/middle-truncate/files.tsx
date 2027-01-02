import { MiddleTruncate } from '../../../src';

const files = ['quarterly-revenue-report-northern-region-final-v3.xlsx', 'onboarding-screens-exploration-round-two.fig', 'notes.md'];

export default function Example() {
  return (
    <div className="col clip">
      {files.map((f) => <MiddleTruncate key={f} text={f} />)}
    </div>
  );
}
