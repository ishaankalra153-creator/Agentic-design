import { useState } from 'react';
import { ListGroup, ListRow, SearchBar } from '../../../src';

const cities = ['Bengaluru', 'Delhi', 'Jaipur', 'Mumbai', 'Pune'];

export default function Example() {
  const [query, setQuery] = useState('');
  const found = cities.filter((c) => c.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="phone">
      <SearchBar label="Search cities" value={query} onValueChange={setQuery} />
      <ListGroup>
        {found.map((city) => (
          <ListRow key={city} title={city} />
        ))}
      </ListGroup>
      <p className="phone-note" role="status">{found.length} cities</p>
    </div>
  );
}
