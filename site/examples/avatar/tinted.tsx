import { Avatar, UserIcon } from '../../../src';

const people = ['Priya Raman', 'Marcus Chen', 'Elena Voss', 'Aisha Bello', 'Jonas Weber'];

export default function Example() {
  return (
    <div className="cluster">
      {people.map((name) => <Avatar key={name} name={name} tinted />)}
      <Avatar name="Unassigned" icon={<UserIcon />} />
      <Avatar name="Acme" shape="square" tinted />
    </div>
  );
}
