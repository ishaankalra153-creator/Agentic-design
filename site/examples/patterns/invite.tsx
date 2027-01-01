import { useState } from 'react';
import { Button, Combobox, Drawer, DrawerClose, Select, Textarea, useToast } from '../../../src';

const people = ['Asha Rao', 'Dev Mehta', 'Mia Chen', 'Kabir Singh', 'Lena Fischer'].map((name) => ({ value: name, label: name }));

/** Render inside `ToastProvider`, mounted once at the app root. */
export default function Invite() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const send = () => {
    if (chosen.length === 0) return setError('Choose at least one person.');
    setSending(true);
    // Stands in for your request. Close only after it succeeds.
    setTimeout(() => {
      setSending(false);
      setOpen(false);
      toast({ title: `Invited ${chosen.length} ${chosen.length === 1 ? 'person' : 'people'}`, variant: 'success' });
      setChosen([]);
    }, 900);
  };

  return (
    <Drawer
      open={open}
      onOpenChange={(next) => { setOpen(next); setError(''); }}
      trigger={<Button>Invite people</Button>}
      title="Invite people"
      description="They get an email with a link to this project."
      footer={
        <>
          <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
          <Button loading={sending} onClick={send}>Send invites</Button>
        </>
      }
    >
      <Combobox multiple label="People" placeholder="Search by name" options={people} value={chosen} error={error} onValueChange={(v) => { setChosen((v as string[]) ?? []); setError(''); }} />
      <Select label="Role" defaultValue="viewer" options={[{ value: 'viewer', label: 'Can view' }, { value: 'editor', label: 'Can edit' }]} />
      <Textarea label="Message" description="Optional." rows={3} />
    </Drawer>
  );
}
