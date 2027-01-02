import { Badge, DescriptionList } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md"><div className="app-body">
      <DescriptionList items={[
        { term: 'Booking', value: 'Casa Azul, Lisbon' },
        { term: 'Dates', value: '14 to 18 February' },
        { term: 'Guests', value: '2 adults' },
        { term: 'Status', value: <Badge variant="success">Confirmed</Badge> },
        { term: 'Total', value: '€568' },
      ]} />
    </div></div>
  );
}
