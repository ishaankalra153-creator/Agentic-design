import { useId, useState } from 'react';
import { cx } from '../../utils/cx';
import { CloseIcon, FileIcon, UploadIcon } from '../../utils/icons';
import './file-upload.css';

export type FileUploadProps = {
  label: string;
  /** The limits, said up front: types and size. */
  description?: string;
  /** Passed to the input, for example "image/*,.pdf". */
  accept?: string;
  multiple?: boolean;
  /** Bytes. Larger files are refused with a message. */
  maxSize?: number;
  onFilesChange?: (files: File[]) => void;
  disabled?: boolean;
  className?: string;
};

const size = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

export function FileUpload({ label, description, accept, multiple, maxSize, onFilesChange, disabled, className }: FileUploadProps) {
  const id = useId();
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const commit = (next: File[]) => { setFiles(next); onFilesChange?.(next); };
  const add = (list: FileList) => {
    const incoming = [...list].slice(0, multiple ? undefined : 1);
    const large = maxSize ? incoming.filter((f) => f.size > maxSize) : [];
    setError(large.length ? `${large.map((f) => f.name).join(', ')}: larger than ${size(maxSize!)}.` : '');
    const ok = incoming.filter((f) => !large.includes(f));
    if (ok.length) commit(multiple ? [...files.filter((f) => !ok.some((n) => n.name === f.name)), ...ok] : ok);
  };
  return (
    <div className={cx('ds-file-upload', className)} data-disabled={disabled || undefined}>
      <label
        className="ds-file-upload-zone" htmlFor={id} data-over={over || undefined}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) add(e.dataTransfer.files); }}
      >
        <UploadIcon variant="outline" />
        <span className="ds-text-label">{label}</span>
        {description && <span id={`${id}-d`} className="ds-file-upload-hint ds-text-meta">{description}</span>}
        <input id={id} type="file" accept={accept} multiple={multiple} disabled={disabled} aria-describedby={description ? `${id}-d` : undefined} onChange={(e) => { if (e.target.files) add(e.target.files); e.target.value = ''; }} />
      </label>
      {error && <p className="ds-file-upload-error ds-text-meta" role="alert">{error}</p>}
      {files.length > 0 && (
        <ul className="ds-file-upload-list">
          {files.map((f) => (
            <li key={f.name} className="ds-text-meta">
              <FileIcon /><span>{f.name}</span><small>{size(f.size)}</small>
              <button type="button" className="ds-focusable" aria-label={`Remove ${f.name}`} onClick={() => commit(files.filter((x) => x !== f))}><CloseIcon /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
