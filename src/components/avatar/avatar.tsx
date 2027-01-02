import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './avatar.css';

export type AvatarProps = {
  /** The person or thing. Used as the accessible name and for the initials fallback. */
  name: string;
  src?: string;
  /** `xs` inline in text and dense rows, `xl` for profile headers. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** `square` for workspaces, teams and companies; `circle` for people. */
  shape?: 'circle' | 'square';
  /** Presence dot. It is added to the accessible name. */
  status?: 'online' | 'away' | 'busy' | 'offline';
  /** Shown instead of initials, for things without a name to shorten. */
  icon?: ReactNode;
  /** Colours the fallback from the name, so each person keeps the same tint everywhere. */
  tinted?: boolean;
  className?: string;
};

const hues = ['violet', 'sky', 'teal', 'plum', 'crimson'];
const hueOf = (name: string) => hues[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % hues.length];

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');

export function Avatar({ name, src, size = 'md', shape = 'circle', status, icon, tinted, className }: AvatarProps) {
  const [loading, setLoading] = useState(false);
  return (
    <BaseAvatar.Root className={cx('ds-avatar', className)} data-size={size} data-shape={shape} data-hue={tinted ? hueOf(name) : undefined} data-loading={loading || undefined} role="img" aria-label={status ? `${name}, ${status}` : name}>
      {src && <BaseAvatar.Image className="ds-avatar-image" src={src} alt="" onLoadingStatusChange={(next) => setLoading(next === 'loading')} />}
      <BaseAvatar.Fallback aria-hidden="true">{icon ?? initials(name)}</BaseAvatar.Fallback>
      {status && <span className="ds-avatar-status" data-status={status} aria-hidden="true" />}
    </BaseAvatar.Root>
  );
}

export type AvatarGroupProps = {
  /** Who is in the group. */
  people: { name: string; src?: string }[];
  /** Faces shown before the rest are counted. */
  max?: number;
  size?: 'xs' | 'sm' | 'md';
  /** Names the group, such as "Reviewers". */
  label: string;
};

export function AvatarGroup({ people, max = 4, size = 'sm', label }: AvatarGroupProps) {
  const shown = people.length > max ? people.slice(0, max - 1) : people;
  const rest = people.slice(shown.length);
  return (
    <span className="ds-avatar-group" role="group" aria-label={label}>
      {shown.map((person) => <Avatar key={person.name} {...person} size={size} />)}
      {rest.length > 0 && (
        <span className="ds-avatar" data-size={size} data-shape="circle" role="img" aria-label={`${rest.length} more: ${rest.map((r) => r.name).join(', ')}`}>+{rest.length}</span>
      )}
    </span>
  );
}
