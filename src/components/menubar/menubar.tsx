import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Menubar as Base } from '@base-ui/react/menubar';
import { cx } from '../../utils/cx';
import { MenuPopup, type MenuProps } from '../menu/menu';
import './menubar.css';

export type MenubarProps = {
  /** Names the bar, for example "Document". */
  label: string;
  /** Each menu takes the same groups `Menu` does. */
  menus: { label: string; groups: MenuProps['groups'] }[];
  className?: string;
};

export function Menubar({ label, menus, className }: MenubarProps) {
  return (
    <Base aria-label={label} className={cx('ds-menubar', className)}>
      {menus.map((menu) => (
        <BaseMenu.Root key={menu.label}>
          <BaseMenu.Trigger className="ds-menubar-trigger ds-focusable ds-text-label">{menu.label}</BaseMenu.Trigger>
          <MenuPopup groups={menu.groups} align="start" />
        </BaseMenu.Root>
      ))}
    </Base>
  );
}
