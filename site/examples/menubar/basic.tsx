import { Menubar } from '../../../src';

export default function Example() {
  return (
    <Menubar label="Document" menus={[
      { label: 'File', groups: [[{ label: 'New document', shortcut: '⌘N' }, { label: 'Duplicate' }], [{ label: 'Delete', variant: 'destructive' }]] },
      { label: 'Edit', groups: [[{ label: 'Undo', shortcut: '⌘Z' }, { label: 'Redo', shortcut: '⇧⌘Z' }]] },
      { label: 'View', groups: [[{ label: 'Comments', checked: true }, { label: 'Outline', checked: false }]] },
    ]} />
  );
}
