import { Button, Tooltip } from '../../../src';
import { FilterIcon, LinkIcon, PlusIcon } from '../../../src/utils/icons';

const tools = [
  { label: 'New issue', icon: <PlusIcon />, keys: ['C'] },
  { label: 'Filter', icon: <FilterIcon />, keys: ['F'] },
  { label: 'Copy link', icon: <LinkIcon />, keys: ['⌘', 'L'] },
];

export default function Example() {
  return (
    <div className="cluster">
      {tools.map((t) => (
        <Tooltip key={t.label} content={t.label} shortcut={t.keys}>
          <Button variant="secondary" size="sm" iconOnly iconStart={t.icon} aria-label={t.label} />
        </Tooltip>
      ))}
    </div>
  );
}
