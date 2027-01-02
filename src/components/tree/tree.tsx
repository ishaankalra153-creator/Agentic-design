import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { CheckIcon, ChevronIcon, FileIcon, FolderIcon, FolderOpenIcon, MinusIcon } from '../../utils/icons';
import { Spinner } from '../spinner';
import './tree.css';

export type TreeNode = {
  id: string;
  label: string;
  children?: TreeNode[];
  /** Replaces the folder or file icon. */
  icon?: ReactNode;
  /** Trailing text, such as a count. */
  end?: ReactNode;
  disabled?: boolean;
  /** Shows a spinner in place of the icon while the children are fetched. */
  loading?: boolean;
};

export type TreeProps = {
  /** Accessible name of the tree. */
  label: string;
  items: TreeNode[];
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (ids: string[]) => void;
  /** The current item, such as the open page. */
  selected?: string | null;
  defaultSelected?: string | null;
  onSelectedChange?: (id: string) => void;
  /** Adds checkboxes. Checking a folder checks everything in it. */
  checkable?: boolean;
  /** Ids of checked leaves. Folder states are worked out from them. */
  checked?: string[];
  defaultChecked?: string[];
  onCheckedChange?: (ids: string[]) => void;
  /** `sm` for dense sidebars and inspectors. */
  size?: 'sm' | 'md';
  /** Hides the chevrons, for small trees where the folder icon already shows what is open. */
  hideChevrons?: boolean;
  className?: string;
};

type Row = { node: TreeNode; parent: string | null };

const leaves = (node: TreeNode): string[] => (node.children?.length ? node.children.flatMap(leaves) : node.disabled ? [] : [node.id]);

function useControlled<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [inner, setInner] = useState(initial);
  const current = value !== undefined ? value : inner;
  return [current, (next: T) => { setInner(next); onChange?.(next); }] as const;
}

export function Tree({ label, items, expanded, defaultExpanded = [], onExpandedChange, selected, defaultSelected = null, onSelectedChange, checkable, checked, defaultChecked = [], onCheckedChange, size = 'md', hideChevrons, className }: TreeProps) {
  const [open, setOpen] = useControlled(expanded, defaultExpanded, onExpandedChange);
  const [current, setCurrent] = useControlled<string | null>(selected, defaultSelected, onSelectedChange as (next: string | null) => void);
  const [marks, setMarks] = useControlled(checked, defaultChecked, onCheckedChange);
  const [focus, setFocus] = useState<string | null>(null);
  const refs = useRef(new Map<string, HTMLLIElement>());
  const typed = useRef({ text: '', at: 0 });
  const base = useId();

  const visible: Row[] = [];
  const walk = (nodes: TreeNode[], parent: string | null) => nodes.forEach((node) => {
    visible.push({ node, parent });
    if (node.children && open.includes(node.id)) walk(node.children, node.id);
  });
  walk(items, null);
  const tabbable = visible.find((r) => r.node.id === focus)?.node.id ?? visible.find((r) => r.node.id === current)?.node.id ?? visible[0]?.node.id;

  const go = (id: string | undefined) => { if (!id) return; setFocus(id); refs.current.get(id)?.focus(); };
  const toggle = (id: string) => setOpen(open.includes(id) ? open.filter((x) => x !== id) : [...open, id]);
  const stateOf = (node: TreeNode) => {
    const all = leaves(node);
    const on = all.filter((id) => marks.includes(id)).length;
    return on === 0 ? false : on === all.length ? true : ('mixed' as const);
  };
  const check = (node: TreeNode) => {
    if (node.disabled) return;
    const all = leaves(node);
    setMarks(stateOf(node) === true ? marks.filter((id) => !all.includes(id)) : [...new Set([...marks, ...all])]);
  };
  const activate = (node: TreeNode) => {
    if (node.disabled) return;
    if (node.children) toggle(node.id);
    else if (checkable) check(node);
    else setCurrent(node.id);
  };

  const key = (e: KeyboardEvent, { node, parent }: Row) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const i = visible.findIndex((r) => r.node.id === node.id);
    const isOpen = open.includes(node.id);
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const k = rtl && e.key === 'ArrowRight' ? 'ArrowLeft' : rtl && e.key === 'ArrowLeft' ? 'ArrowRight' : e.key;
    if (k === 'ArrowDown') go(visible[i + 1]?.node.id);
    else if (k === 'ArrowUp') go(visible[i - 1]?.node.id);
    else if (k === 'Home') go(visible[0]?.node.id);
    else if (k === 'End') go(visible.at(-1)?.node.id);
    else if (k === 'ArrowRight') { if (node.children) { if (!isOpen) toggle(node.id); else go(node.children[0]?.id); } }
    else if (k === 'ArrowLeft') { if (node.children && isOpen) toggle(node.id); else go(parent ?? undefined); }
    else if (k === 'Enter') activate(node);
    else if (k === ' ') { if (checkable) check(node); else activate(node); }
    else if (k === '*') setOpen([...new Set([...open, ...visible.filter((r) => r.parent === parent && r.node.children).map((r) => r.node.id)])]);
    else if (k.length === 1) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at > 500 ? '' : typed.current.text) + k.toLowerCase(), at: now };
      const from = typed.current.text.length > 1 ? i : i + 1;
      go([...visible.slice(from), ...visible.slice(0, from)].find((r) => r.node.label.toLowerCase().startsWith(typed.current.text))?.node.id);
    } else return;
    e.preventDefault();
    e.stopPropagation();
  };

  const render = (nodes: TreeNode[], parent: string | null, depth: number): ReactNode => nodes.map((node) => {
    const isOpen = node.children ? open.includes(node.id) : undefined;
    const state = checkable ? stateOf(node) : undefined;
    const labelId = `${base}-${node.id}`;
    return (
      <li
        key={node.id}
        role="treeitem"
        className="ds-tree-item"
        aria-labelledby={node.end != null ? `${labelId} ${labelId}-end` : labelId}
        aria-expanded={isOpen}
        aria-selected={checkable ? undefined : current === node.id}
        aria-checked={state}
        aria-disabled={node.disabled || undefined}
        tabIndex={tabbable === node.id ? 0 : -1}
        ref={(el) => { if (el) refs.current.set(node.id, el); else refs.current.delete(node.id); }}
        onKeyDown={(e) => { if (e.target === e.currentTarget) key(e, { node, parent }); }}
        onFocus={(e) => { if (e.target === e.currentTarget) setFocus(node.id); }}
      >
        <div className="ds-tree-row" style={{ paddingInlineStart: `calc(var(--ds-space-inset-sm) + ${depth} * var(--ds-space-gap-xl))` }} onClick={() => { activate(node); go(node.id); }}>
          {!hideChevrons && <span className="ds-tree-chevron">{node.children && <ChevronIcon />}</span>}
          {checkable && (
            <span className="ds-tree-check" data-state={state === true ? 'on' : state === 'mixed' ? 'mixed' : 'off'} aria-hidden="true" onClick={(e) => { e.stopPropagation(); check(node); go(node.id); }}>
              {state === true ? <CheckIcon /> : state === 'mixed' ? <MinusIcon /> : null}
            </span>
          )}
          <span className="ds-tree-icon">{node.loading ? <Spinner label="Loading" /> : node.icon ?? (node.children ? (isOpen ? <FolderOpenIcon /> : <FolderIcon />) : <FileIcon />)}</span>
          <span className="ds-tree-label" id={labelId} title={node.label}>{node.label}</span>
          {node.end != null && <span className="ds-tree-end ds-text-caption" id={`${labelId}-end`}>{node.end}</span>}
        </div>
        {node.children && isOpen && <ul role="group" className="ds-tree-group" style={{ ['--tree-depth' as string]: depth }} data-flat={hideChevrons || undefined}>{render(node.children, node.id, depth + 1)}</ul>}
      </li>
    );
  });

  return <ul role="tree" aria-label={label} aria-multiselectable={checkable || undefined} data-size={size} className={cx('ds-tree ds-text-body', className)}>{render(items, null, 0)}</ul>;
}
