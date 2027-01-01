import { Button } from '../../src';

export default function Demo() {
  return (
    <>
      <div className="row">
        <Button>Save changes</Button>
        <Button variant="secondary">Export data</Button>
        <Button variant="ghost">View history</Button>
        <Button variant="destructive">Delete project</Button>
      </div>
      <div className="row">
        <Button size="sm">Add member</Button>
        <Button size="lg">Add member</Button>
        <Button loading>Saving changes</Button>
        <Button disabled>Save changes</Button>
      </div>
    </>
  );
}
