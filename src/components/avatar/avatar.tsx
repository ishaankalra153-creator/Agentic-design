import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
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
  className?: string;
};

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');

export function Avatar({ name, src, size = 'md', shape = 'circle', status, className }: AvatarProps) {
  return (
    <BaseAvatar.Root className={cx('ds-avatar', className)} data-size={size} data-shape={shape} role="img" aria-label={status ? `${name}, ${status}` : name}>
      {src && <BaseAvatar.Image className="ds-avatar-image" src={src} alt="" />}
      <BaseAvatar.Fallback aria-hidden="true">{initials(name)}</BaseAvatar.Fallback>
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
