import { useState } from 'react';
import { SegmentedControl } from '../../../src';

export default function Example() {
  const [view, setView] = useState('list');
  return (
    <div className="stack">
      <SegmentedControl
        size="sm"
        aria-label="View"
        value={view}
        onValueChange={setView}
        options={[{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }, { value: 'cal', label: 'Calendar' }]}
      />
      <span>Showing the {view} view.</span>
    </div>
  );
}
