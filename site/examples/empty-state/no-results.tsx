import { useState } from 'react';
import { Button, EmptyState, Input } from '../../../src';
import { SearchIcon } from '../../../src/utils/icons';

export default function Example() {
  const [query, setQuery] = useState('fare brakedown');
  return (
    <div className="app">
      <div className="app-body">
        <Input label="Search issues" type="search" iconStart={<SearchIcon />} value={query} onValueChange={setQuery} />
        <EmptyState size="sm" title={`No issues match “${query}”`} description="Check the spelling, or search archived issues too." actions={<><Button size="sm" variant="secondary" onClick={() => setQuery('')}>Clear search</Button><Button size="sm" variant="ghost">Include archived</Button></>} />
      </div>
    </div>
  );
}
