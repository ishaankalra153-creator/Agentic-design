import { Button } from '../../../src';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Workspace settings</span></div>
      <ul className="items">
        <li className="item">
          <span className="item-main"><span className="item-title">Transfer ownership</span><span className="muted small">Only the owner can do this. Ask Priya Raman.</span></span>
          <Button size="sm" variant="secondary" disabled>Transfer</Button>
        </li>
        <li className="item">
          <span className="item-main"><span className="item-title">Delete workspace</span><span className="muted small">Removes 214 issues and 6 projects for everyone.</span></span>
          <Button size="sm" variant="destructive">Delete</Button>
        </li>
      </ul>
    </div>
  );
}
