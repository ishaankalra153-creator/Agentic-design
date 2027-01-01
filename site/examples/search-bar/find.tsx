import { useState } from 'react';
import { ListGroup, ListRow, SearchBar } from '../../../src';

const places = ['Alfama Rooms', 'Avenida Hotel', 'Riverside Suites', 'Baixa House'];

export default function Example() {
  const [query, setQuery] = useState('');
  const found = places.filter((p) => p.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="phone">
      <SearchBar label="Search stays" placeholder="Name or neighbourhood" value={query} onValueChange={setQuery} onCancel={() => setQuery('')} />
      <ListGroup header={query ? `${found.length} results` : 'Recent'} footer={found.length ? undefined : `Nothing matches “${query}”.`}>
        {found.map((p) => <ListRow key={p} title={p} subtitle="Lisbon" onPress={() => {}} />)}
      </ListGroup>
    </div>
  );
}
