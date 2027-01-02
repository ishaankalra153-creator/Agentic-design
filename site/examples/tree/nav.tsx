import { useState } from 'react';
import { Tree, type TreeNode } from '../../../src';
import { HomeIcon, InboxIcon, StarIcon, UserIcon } from '../../../src/utils/icons';

const items: TreeNode[] = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'inbox', label: 'Inbox', icon: <InboxIcon />, end: 4 },
  { id: 'fav', label: 'Favourites', icon: <StarIcon />, children: [{ id: 'roadmap', label: 'Roadmap 2027' }, { id: 'launch', label: 'Launch checklist' }] },
  { id: 'teams', label: 'Teams', icon: <UserIcon />, children: [
    { id: 'mobile', label: 'Mobile', children: [{ id: 'm-issues', label: 'Issues', end: 12 }, { id: 'm-cycles', label: 'Cycles' }] },
    { id: 'platform', label: 'Platform', children: [{ id: 'p-issues', label: 'Issues', end: 7 }] },
  ] },
];

export default function Example() {
  const [page, setPage] = useState('inbox');
  return (
    <div className="app" data-width="sm">
      <div className="app-body"><Tree size="sm" label="Workspace" items={items} defaultExpanded={['fav', 'teams', 'mobile']} selected={page} onSelectedChange={setPage} /></div>
    </div>
  );
}
