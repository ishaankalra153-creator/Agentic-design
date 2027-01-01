import { ToggleGroup } from '../../../src';

const format = [
  { value: 'bold', label: 'Bold', icon: <strong aria-hidden="true">B</strong>, iconOnly: true },
  { value: 'italic', label: 'Italic', icon: <em aria-hidden="true">I</em>, iconOnly: true },
  { value: 'underline', label: 'Underline', icon: <u aria-hidden="true">U</u>, iconOnly: true },
];

export default function Example() {
  return (
    <ToggleGroup aria-label="Text style" multiple options={format} defaultValue={['bold']} />
  );
}
