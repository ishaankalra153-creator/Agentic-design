import { useState } from 'react';
import { WheelPicker } from '../../../src';

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((v) => ({ value: v, label: v }));

export default function Example() {
  const [size, setSize] = useState('M');
  return (
    <div className="stack">
      <WheelPicker label="Size" options={sizes} value={size} onValueChange={setSize} />
      <span role="status">Size {size}</span>
    </div>
  );
}
