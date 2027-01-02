import { Autocomplete } from '@base-ui/react/autocomplete';
import { Dialog } from '@base-ui/react/dialog';
import { useState, type ReactElement, type ReactNode } from 'react';
import { Kbd } from '../kbd';
import { Spinner } from '../spinner';
import { CloseIcon, SearchIcon } from '../../utils/icons';
import '../search-bar/search-bar.css';
import './command.css';

export type CommandItem = {
  /** Unique across all groups. */
  id: string;
  label: string;
  /** 16px decorative icon. */
  icon?: ReactNode;
  /** Where the result lives, shown at the end. */
  path?: string;
  /** Keys shown at the end. Visual only. */
  shortcut?: string[];
  /** Extra words that should match the search. */
  keywords?: string;
  onSelect?: () => void;
};

export type CommandGroup = { label: string; items: CommandItem[] };

export type CommandProps = {
  /** Names the palette for screen readers. */
  title: string;
  groups: CommandGroup[];
  /** The element that opens it, usually a Button. */
  trigger?: ReactElement<Record<string, unknown>>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  placeholder?: string;
  /** What the commands act on, such as the selected issue. Shown above the search. */
  context?: ReactNode;
  /** Shows a spinner while results are fetched. */
  loading?: boolean;
  /** Shown when nothing matches. */
  empty?: ReactNode;
};

/** Wraps the part of `text` that matches the search. */
function Match({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return <>{text.slice(0, at)}<mark className="ds-command-mark">{text.slice(at, at + query.length)}</mark>{text.slice(at + query.length)}</>;
}

export function Command({ title, groups, trigger, open, onOpenChange, placeholder = 'Type a command or search', context, loading, empty = 'No results' }: CommandProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange?.(next)}>
      {trigger && <Dialog.Trigger render={trigger} />}
      <Dialog.Portal>
        <Dialog.Backdrop className="ds-command-backdrop" />
        <Dialog.Popup className="ds-command ds-text-body">
          <Dialog.Title className="ds-command-title">{title}</Dialog.Title>
          {context && <div className="ds-command-context">{context}</div>}
          <Body groups={groups} placeholder={placeholder} loading={loading} empty={empty} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Body({ groups, placeholder, loading, empty }: { groups: CommandGroup[]; placeholder: string; loading?: boolean; empty: ReactNode }) {
  const [query, setQuery] = useState('');
  // Best match first: a name that starts with the search, then one that holds it, then the rest.
  const needle = query.trim().toLowerCase();
  const score = (item: CommandItem) => {
    const label = item.label.toLowerCase();
    return !needle ? 0 : label.startsWith(needle) ? 0 : label.includes(needle) ? 1 : 2;
  };
  const items = groups
    .map((group) => ({ value: group.label, items: [...group.items].sort((a, b) => score(a) - score(b)) }))
    .sort((a, b) => Math.min(...a.items.map(score)) - Math.min(...b.items.map(score)));
  const contains = Autocomplete.useFilter({ sensitivity: 'base' });
  return (
    <Autocomplete.Root
      inline
      open
      value={query}
      onValueChange={setQuery}
      items={items}
      autoHighlight="always"
      keepHighlight
      itemToStringValue={(item: CommandItem) => item.label}
      filter={(item: CommandItem, query: string) => contains.contains(`${item.label} ${item.path ?? ''} ${item.keywords ?? ''}`, query)}
    >
      <div className="ds-command-search">
        <div className="ds-search-field">
          <SearchIcon />
          <Autocomplete.Input className="ds-command-input" placeholder={placeholder} aria-label={placeholder} />
          {loading && <Spinner label="Loading results" />}
          {query && <button type="button" className="ds-search-button ds-focusable" aria-label="Clear search" onClick={() => setQuery('')}><CloseIcon /></button>}
        </div>
      </div>
      <div className="ds-command-results">
        <Autocomplete.Empty><div className="ds-command-empty">{loading ? 'Searching' : empty}</div></Autocomplete.Empty>
        <Autocomplete.List className="ds-command-list">
          {(group: { value: string; items: CommandItem[] }) => (
            <Autocomplete.Group key={group.value} items={group.items} className="ds-command-group">
              <Autocomplete.GroupLabel className="ds-command-group-label">{group.value}</Autocomplete.GroupLabel>
              <Autocomplete.Collection>
                {(item: CommandItem) => <Row key={item.id} item={item} />}
              </Autocomplete.Collection>
            </Autocomplete.Group>
          )}
        </Autocomplete.List>
      </div>
      <div className="ds-command-footer" aria-hidden="true">
        <span><Kbd>Esc</Kbd>Close</span>
        <span className="ds-command-footer-end"><Kbd>↑</Kbd><Kbd>↓</Kbd>Navigate</span>
        <span><Kbd>↵</Kbd>Select</span>
      </div>
    </Autocomplete.Root>
  );
}

function Row({ item }: { item: CommandItem }) {
  return (
    <Autocomplete.Value>
      {(query: string) => (
        <Dialog.Close
          nativeButton={false}
          render={<Autocomplete.Item value={item} className="ds-command-item" onClick={() => item.onSelect?.()} />}
        >
          {item.icon}
          <span className="ds-command-label"><Match text={item.label} query={query} /></span>
          {item.path && <span className="ds-command-path">{item.path}</span>}
          {item.shortcut && <Kbd keys={item.shortcut} aria-hidden="true" />}
        </Dialog.Close>
      )}
    </Autocomplete.Value>
  );
}
