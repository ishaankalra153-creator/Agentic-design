import { Meter } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md"><div className="app-body" style={{ gap: 'var(--ds-space-gap-lg)' }}>
      <Meter label="Storage" value={2.1} max={10} valueText="2.1 of 10 GB" warnAt={8} />
      <Meter label="Seats" value={18} max={20} valueText="18 of 20, 2 left" warnAt={18} />
      <Meter label="Monthly builds" value={100} valueText="Limit reached" />
    </div></div>
  );
}
