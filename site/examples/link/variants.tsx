import { Link } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <p>Read the <Link href="#tokens">token guide</Link> before adding a colour, or see <Link href="https://base-ui.com" external>Base UI</Link>.</p>
      <Link href="#all" variant="standalone">View all releases</Link>
      <Link href="#privacy" variant="muted">Privacy</Link>
    </div>
  );
}
