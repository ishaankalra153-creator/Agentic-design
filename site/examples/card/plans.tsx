import { useState } from 'react';
import { Badge, Button, Card, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../src';

const plans = [
  { id: 'team', name: 'Team', price: '$12', note: 'Per member, monthly. Up to 20 members.' },
  { id: 'business', name: 'Business', price: '$24', note: 'Single sign-on, audit log and priority support.' },
];

export default function Example() {
  const [plan, setPlan] = useState('team');
  return (
    <div className="cols">
      {plans.map((p) => (
        <Card key={p.id} selected={plan === p.id}>
          <CardHeader action={plan === p.id && <Badge variant="primary">Current</Badge>}>
            <CardTitle>{p.name}</CardTitle>
            <span className="price">{p.price}</span>
            <CardDescription>{p.note}</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant={plan === p.id ? 'secondary' : 'primary'} disabled={plan === p.id} onClick={() => setPlan(p.id)}>
              {plan === p.id ? 'Your plan' : `Switch to ${p.name}`}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
