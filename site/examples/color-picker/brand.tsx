import { useState } from 'react';
import { Button, ColorPicker } from '../../../src';

const swatches = ['#C22570', '#0090D0', '#5D4B98', '#00A086', '#A55F00', '#1F1B1D'];

export default function Example() {
  const [color, setColor] = useState('#C22570');
  return (
    <div className="col">
      <ColorPicker label="Accent colour" value={color} onValueChange={setColor} swatches={swatches} description="Used on links and buttons in your docs." />
      <Button variant="secondary" disabled={color === '#C22570'} onClick={() => setColor('#C22570')}>Reset</Button>
    </div>
  );
}
