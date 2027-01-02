import { Card, CardDescription, CardGroup, CardIcon, CardTitle, FileIcon, GridIcon, InboxIcon, UserIcon } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <CardGroup columns={2}>
        <Card><CardIcon><FileIcon /></CardIcon><CardTitle>Quickstart</CardTitle><CardDescription>Publish your first page in minutes.</CardDescription></Card>
        <Card variant="plain"><CardIcon><GridIcon /></CardIcon><CardTitle>Components</CardTitle><CardDescription>Everything you can place on a page.</CardDescription></Card>
      </CardGroup>
      <CardGroup columns={2} joined>
        <Card orientation="horizontal"><CardIcon><InboxIcon /></CardIcon><div><CardTitle>Inbox</CardTitle><CardDescription>12 waiting for you</CardDescription></div></Card>
        <Card orientation="horizontal"><CardIcon><UserIcon /></CardIcon><div><CardTitle>Members</CardTitle><CardDescription>8 active</CardDescription></div></Card>
      </CardGroup>
    </div>
  );
}
