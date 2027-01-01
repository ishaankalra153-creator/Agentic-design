import { Fab } from '../../../src';

const Plus = () => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9" /></svg>
);

export default function Example() {
  return (
    <div className="row">
      <Fab icon={<Plus />} label="Compose" />
      <Fab icon={<Plus />} label="Compose" size="lg" />
      <Fab icon={<Plus />} label="Compose" extended />
    </div>
  );
}
