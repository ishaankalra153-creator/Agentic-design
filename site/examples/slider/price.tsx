import { useState } from 'react';
import { Badge, Button, Slider } from '../../../src';

const fares = [420, 515, 612, 742, 860, 990, 1240, 1980];

export default function Example() {
  const [range, setRange] = useState([500, 1200]);
  const count = fares.filter((f) => f >= range[0]! && f <= range[1]!).length;
  return (
    <div className="app" data-width="md">
      <div className="app-head"><span className="app-title">Filter flights</span><Badge>{count} results</Badge></div>
      <div className="app-body"><Slider label="Price" min={300} max={2000} step={10} value={range} onValueChange={setRange} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} /></div>
      <div className="app-foot"><Button size="sm" variant="ghost" onClick={() => setRange([300, 2000])}>Reset</Button><Button size="sm">Show flights</Button></div>
    </div>
  );
}
