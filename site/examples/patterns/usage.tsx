import { useState } from 'react';
import { Alert, Breadcrumb, Button, Card, CardDescription, CardFooter, CardTitle, Dialog, DialogClose, NumberField, Progress, useToast } from '../../../src';

const PRICE = 800;
const money = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

/** Render inside `ToastProvider`, mounted once at the app root. */
export default function Usage() {
  const { toast } = useToast();
  const [paid, setPaid] = useState(10);
  const [seats, setSeats] = useState<number | null>(10);
  const used = 9;
  const next = seats ?? paid;

  return (
    <div className="pattern">
      <Breadcrumb items={[{ label: 'Settings', href: '#settings' }, { label: 'Billing', href: '#billing' }, { label: 'Plan and usage' }]} />
      {used / paid >= 0.9 && <Alert variant="warning" title="You are almost out of seats">Add seats before inviting more people.</Alert>}
      <Card>
        <CardTitle as="h2">Usage this month</CardTitle>
        <Progress label={`Seats: ${used} of ${paid}`} value={used} max={paid} showValue={false} tone={used / paid >= 0.9 ? 'destructive' : 'default'} />
        <Progress label="Storage: 34 of 100 GB" value={34} max={100} showValue={false} />
      </Card>
      <Card>
        <CardTitle as="h2">Change seats</CardTitle>
        <CardDescription>{money(PRICE)} per seat each month.</CardDescription>
        <NumberField label="Seats" value={seats} onValueChange={setSeats} min={used} max={200} description={`At least ${used}, the number in use.`} />
        <CardFooter>
          <Dialog
            size="sm"
            trigger={<Button disabled={next === paid}>Review change</Button>}
            title={`Change to ${next} seats?`}
            description={`Your monthly total becomes ${money(next * PRICE)}.`}
            footer={
              <>
                <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
                <DialogClose render={<Button />} onClick={() => { setPaid(next); toast({ title: 'Seats updated', variant: 'success' }); }}>Confirm</DialogClose>
              </>
            }
          />
        </CardFooter>
      </Card>
    </div>
  );
}
