import { Button } from '../../../src';

const Plus = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9" /></svg>
);
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" /></svg>
);

export default function Icons() {
  return (
    <div className="row">
      <Button iconStart={<Plus />}>New project</Button>
      <Button variant="secondary" iconEnd={<Arrow />}>Continue</Button>
    </div>
  );
}
