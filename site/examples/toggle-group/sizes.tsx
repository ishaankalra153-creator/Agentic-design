import { ToggleGroup } from '../../../src';

const align = [{ value: 'left', label: 'Left' }, { value: 'center', label: 'Center' }, { value: 'right', label: 'Right', disabled: true }];

export default function Example() {
  return (
    <div className="row">
      <ToggleGroup aria-label="Align, small" size="sm" options={align} defaultValue={['left']} />
      <ToggleGroup aria-label="Align, medium" options={align} defaultValue={['center']} />
    </div>
  );
}
