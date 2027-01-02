import { useState } from 'react';
import { CopyIcon, EditIcon, LinkIcon, TrashIcon } from '../../../src/utils/icons';
import { Toolbar } from '../../../src';

export default function Example() {
  const [editing, setEditing] = useState(true);
  return (
    <Toolbar label="Selection" groups={[
      [{ label: 'Edit mode', icon: <EditIcon />, pressed: editing, onPressedChange: setEditing }],
      [{ label: 'Duplicate', icon: <CopyIcon /> }, { label: 'Copy link', icon: <LinkIcon /> }, { label: 'Delete', icon: <TrashIcon /> }],
      [{ label: 'Share' }],
    ]} />
  );
}
