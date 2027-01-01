import { Menu as BaseMenu } from '@base-ui/react/menu';
import type { ReactElement, ReactNode } from 'react';
import './menu.css';

export type MenuAction = {
  label: string;
  /** 16px decorative icon. */
  icon?: ReactNode;
  /** Shown at the end. Visual only: bind the key yourself. */
  shortcut?: string;
  onSelect?: () => void;
  variant?: 'default' | 'destructive';
  disabled?: boolean;
};

export type MenuProps = {
  /** The element that opens the menu, usually a Button. */
  trigger: ReactElement<Record<string, unknown>>;
  /** Groups of actions. A separator is drawn between groups. */
  groups: MenuAction[][];
  align?: 'start' | 'center' | 'end';
};

export function Menu({ trigger, groups, align = 'start' }: MenuProps) {
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal>
        <BaseMenu.Positioner className="ds-menu-positioner" sideOffset={4} align={align}>
          <BaseMenu.Popup className="ds-menu-popup ds-text-body">
            {groups.map((group, index) => (
              <BaseMenu.Group key={index}>
                {index > 0 && <BaseMenu.Separator className="ds-menu-separator" />}
                {group.map((action) => (
                  <BaseMenu.Item
                    key={action.label}
                    className="ds-menu-item"
                    data-variant={action.variant ?? 'default'}
                    disabled={action.disabled}
                    onClick={action.onSelect}
                  >
                    <span className="ds-menu-label">
                      {action.icon}
                      {action.label}
                    </span>
                    {action.shortcut && <kbd className="ds-menu-shortcut" aria-hidden="true">{action.shortcut}</kbd>}
                  </BaseMenu.Item>
                ))}
              </BaseMenu.Group>
            ))}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}
