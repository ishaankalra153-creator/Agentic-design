import { useRef, useState } from 'react';
import { cx } from '../../utils/cx';
import { ArrowBackIcon, CloseIcon, SearchIcon } from '../../utils/icons';
import { usePlatform, type Platform } from '../../utils/platform';
import './search-bar.css';

export type SearchBarProps = {
  /** Accessible name. */
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called when the keyboard's search key is pressed. */
  onSearch?: (value: string) => void;
  /** Called when the person leaves the search. */
  onCancel?: () => void;
  platform?: Platform;
  className?: string;
};

export function SearchBar({ label = 'Search', placeholder = 'Search', value, defaultValue = '', onValueChange, onSearch, onCancel, platform, className }: SearchBarProps) {
  const os = usePlatform(platform);
  const [inner, setInner] = useState(defaultValue);
  const [active, setActive] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const text = value ?? inner;
  const set = (next: string) => { setInner(next); onValueChange?.(next); };
  const cancel = () => { set(''); setActive(false); input.current?.blur(); onCancel?.(); };
  return (
    <form role="search" aria-label={label} className={cx('ds-search ds-text-body', className)} data-platform={os} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(false); }} onSubmit={(e) => { e.preventDefault(); onSearch?.(text); input.current?.blur(); }}>
      <div className="ds-search-field">
        {os === 'android' && active ? (
          <button type="button" className="ds-search-button ds-focusable" aria-label="Leave search" onClick={cancel}><ArrowBackIcon /></button>
        ) : (
          <SearchIcon />
        )}
        <input ref={input} type="search" enterKeyHint="search" aria-label={label} placeholder={placeholder} value={text} onChange={(e) => set(e.target.value)} onFocus={() => setActive(true)} onKeyDown={(e) => e.key === 'Escape' && cancel()} />
        {text && (
          <button type="button" className="ds-search-button ds-focusable" aria-label="Clear search" onClick={() => { set(''); input.current?.focus(); }}><CloseIcon /></button>
        )}
      </div>
      {os === 'ios' && active && <button type="button" className="ds-search-cancel ds-focusable" onMouseDown={(e) => e.preventDefault()} onClick={cancel}>Cancel</button>}
    </form>
  );
}
