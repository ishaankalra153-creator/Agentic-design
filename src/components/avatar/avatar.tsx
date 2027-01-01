import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { cx } from '../../utils/cx';
import './avatar.css';

export type AvatarProps = {
  /** The person or thing. Used as the accessible name and for the initials fallback. */
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  return (
    <BaseAvatar.Root className={cx('ds-avatar', className)} data-size={size} role="img" aria-label={name}>
      {src && <BaseAvatar.Image className="ds-avatar-image" src={src} alt="" />}
      <BaseAvatar.Fallback aria-hidden="true">{initials(name)}</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}
