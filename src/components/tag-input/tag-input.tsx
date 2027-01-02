import { useId, useState, type KeyboardEvent } from 'react';
import { cx } from '../../utils/cx';
import { CloseIcon } from '../../utils/icons';
import './tag-input.css';

export type TagInputProps = {
  label: string;
  description?: string;
  placeholder?: string;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  /** Return a message to refuse a tag. */
  validate?: (tag: string) => string | undefined;
  disabled?: boolean;
  className?: string;
};

export function TagInput({ label, description, placeholder, value, defaultValue = [], onValueChange, validate, disabled, className }: TagInputProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultValue);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const tags = value ?? own;
  const commit = (next: string[]) => { setOwn(next); onValueChange?.(next); };
  const add = () => {
    const tag = draft.trim().replace(/,$/, '');
    if (!tag) return;
    const problem = tags.some((t) => t.toLowerCase() === tag.toLowerCase()) ? `${tag} is already added.` : validate?.(tag);
    if (problem) return setError(problem);
    commit([...tags, tag]);
    setDraft('');
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
    if (e.key === 'Backspace' && !draft && tags.length) commit(tags.slice(0, -1));
  };
  const note = error || description;
  return (
    <div className={cx('ds-tag-input', className)} data-disabled={disabled || undefined}>
      <label className="ds-text-label" htmlFor={id}>{label}</label>
      <div className="ds-tag-input-box" data-invalid={error ? '' : undefined}>
        {tags.map((tag) => (
          <span key={tag} className="ds-tag-input-tag ds-text-label-sm">
            {tag}
            <button type="button" className="ds-focusable" disabled={disabled} aria-label={`Remove ${tag}`} onClick={() => commit(tags.filter((t) => t !== tag))}><CloseIcon /></button>
          </span>
        ))}
        <input id={id} value={draft} disabled={disabled} placeholder={tags.length ? '' : placeholder} aria-invalid={error ? true : undefined} aria-describedby={note ? `${id}-n` : undefined} onChange={(e) => { setDraft(e.target.value); setError(''); }} onKeyDown={onKeyDown} onBlur={add} />
      </div>
      {note && <p id={`${id}-n`} className="ds-tag-input-note ds-text-meta" data-error={error ? '' : undefined} aria-live="polite">{note}</p>}
    </div>
  );
}
