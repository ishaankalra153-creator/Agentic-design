import { Button, Popover } from '../../../src';

export default function Example() {
  return (
    <div className="narrow spread">
      <span className="price">$742</span>
      <Popover side="top" title="Fare breakdown" trigger={<Button variant="ghost" size="sm">What is included?</Button>}>
        <div className="col small">
          <div className="spread"><span>Fare</span><span className="num">$610</span></div>
          <div className="spread"><span>Taxes and fees</span><span className="num">$97</span></div>
          <div className="spread"><span>Checked bag</span><span className="num">$35</span></div>
        </div>
      </Popover>
    </div>
  );
}
