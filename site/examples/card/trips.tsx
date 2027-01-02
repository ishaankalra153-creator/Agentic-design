import { AvatarGroup, Badge, Card, CardDescription, CardHeader, CardTitle } from '../../../src';

const trips = [
  { city: 'Lisbon offsite', when: '14–18 Mar · 6 travellers', state: 'Booking', tone: 'warning', people: ['Priya Raman', 'Marcus Chen', 'Elena Voss', 'Aisha Bello', 'Wen Li', 'Tomás Ortega'] },
  { city: 'Client visit, Berlin', when: '2–3 Apr · 2 travellers', state: 'Confirmed', tone: 'success', people: ['Elena Voss', 'Wen Li'] },
] as const;

export default function Example() {
  return (
    <div className="cols">
      {trips.map((trip) => (
        <Card key={trip.city} interactive>
          <CardHeader action={<Badge variant={trip.tone} dot>{trip.state}</Badge>}>
            <CardTitle><a href="#trip">{trip.city}</a></CardTitle>
            <CardDescription>{trip.when}</CardDescription>
          </CardHeader>
          <AvatarGroup label={`${trip.city} travellers`} people={trip.people.map((name) => ({ name }))} />
        </Card>
      ))}
    </div>
  );
}
