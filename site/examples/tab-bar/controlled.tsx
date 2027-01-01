import { useState } from 'react';
import { TabBar } from '../../../src';

const Home = () => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7.5L8 3l5 4.5V13H3z" /></svg>
);
const Search = () => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 2.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM10.5 10.5L13.5 13.5" /></svg>
);
const User = () => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM3 13.5c.6-2.6 2.6-3.5 5-3.5s4.4.9 5 3.5" /></svg>
);

const items = [
  { value: 'home', label: 'Home', icon: <Home /> },
  { value: 'search', label: 'Search', icon: <Search />, badge: true },
  { value: 'profile', label: 'Profile', icon: <User />, badge: 3 },
];

export default function Example() {
  const [value, setValue] = useState('home');
  return (
    <div className="phone">
      <p className="phone-body">Showing {value}</p>
      <TabBar label="Sections" items={items} value={value} onValueChange={setValue} />
    </div>
  );
}
