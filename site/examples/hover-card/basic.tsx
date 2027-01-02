import { Avatar, HoverCard } from '../../../src';

export default function Example() {
  return (
    <p>
      Assigned to{' '}
      <HoverCard href="#priya" content={<div className="row"><Avatar name="Priya Raman" tinted /><div><strong>Priya Raman</strong><div className="muted">Design lead · Mobile team</div></div></div>}>Priya Raman</HoverCard>
      {' '}until Friday.
    </p>
  );
}
