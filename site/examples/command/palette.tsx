import { useState } from 'react';
import { Button, Command, FileIcon, InboxIcon, LinkIcon, PlusIcon, SearchIcon, UserIcon } from '../../../src';

const groups = [
  { label: 'Actions', items: [
    { id: 'new', label: 'Create issue', icon: <PlusIcon />, shortcut: ['C'] },
    { id: 'invite', label: 'Invite teammate', icon: <UserIcon />, keywords: 'member add' },
    { id: 'copy', label: 'Copy page link', icon: <LinkIcon />, shortcut: ['⌘', 'L'] },
  ] },
  { label: 'Go to', items: [
    { id: 'inbox', label: 'Inbox', icon: <InboxIcon />, path: 'Workspace' },
    { id: 'members', label: 'Members', icon: <UserIcon />, path: 'Settings' },
    { id: 'billing', label: 'Billing', icon: <FileIcon />, path: 'Settings' },
  ] },
];

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Command title="Command menu" groups={groups} open={open} onOpenChange={setOpen}
      trigger={<Button variant="secondary" iconStart={<SearchIcon />}>Search or jump to</Button>} />
  );
}
