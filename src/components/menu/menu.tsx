import { CheckIcon } from '../../utils/icons';
import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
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
  /** Second line explaining the action. */
  description?: string;
  /** Makes the item a toggle that shows a check mark. */
  checked?: boolean;
  disabled?: boolean;
};

export type MenuProps = {
  /** The element that opens the menu, usually a Button. */
  trigger: ReactElement<Record<string, unknown>>;
  /** Groups of actions. A separator is drawn between groups; a group may carry a heading. */
  groups: (MenuAction[] | { label: string; items: MenuAction[] })[];
  align?: 'start' | 'center' | 'end';
};

/** The popup shared by both menus. Base UI's context menu reuses the menu parts. */
function Popup({ groups, align }: Required<Pick<MenuProps, 'groups'>> & { align?: MenuProps['align'] }) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner className="ds-menu-positioner" sideOffset={4} align={align}>
        <BaseMenu.Popup className="ds-menu-popup ds-text-body">
            {groups.map((group, index) => {
              const items = Array.isArray(group) ? group : group.items;
              return (
                <BaseMenu.Group key={index}>
                  {index > 0 && <BaseMenu.Separator className="ds-menu-separator" />}
                  {!Array.isArray(group) && <BaseMenu.GroupLabel className="ds-menu-heading">{group.label}</BaseMenu.GroupLabel>}
                  {items.map((action) => {
                    const Item = action.checked === undefined ? BaseMenu.Item : BaseMenu.CheckboxItem;
                    return (
                      <Item
                        key={action.label}
                        className="ds-menu-item"
                        data-variant={action.variant ?? 'default'}
                        disabled={action.disabled}
                        onClick={action.onSelect}
                        {...(action.checked === undefined ? null : { checked: action.checked })}
                      >
                        <span className="ds-menu-label">
                          {action.icon}
                          <span className="ds-option-text">
                            {action.label}
                            {action.description && <span className="ds-option-description">{action.description}</span>}
                          </span>
                        </span>
                        {action.shortcut && <kbd className="ds-menu-shortcut" aria-hidden="true">{action.shortcut}</kbd>}
                        {action.checked && <CheckIcon className="ds-icon" />}
                      </Item>
                    );
                  })}
                </BaseMenu.Group>
              );
            })}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export function Menu({ trigger, groups, align = 'start' }: MenuProps) {
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger} />
      <Popup groups={groups} align={align} />
    </BaseMenu.Root>
  );
}

export type ContextMenuProps = {
  /** The area that opens the menu on right-click or long press. */
  children: ReactElement<Record<string, unknown>>;
  /** The same groups `Menu` takes. */
  groups: MenuProps['groups'];
};

export function ContextMenu({ children, groups }: ContextMenuProps) {
  return (
    <BaseContextMenu.Root>
      <BaseContextMenu.Trigger render={children} />
      <Popup groups={groups} />
    </BaseContextMenu.Root>
  );
}
