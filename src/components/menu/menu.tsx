import { CheckIcon, ChevronIcon } from '../../utils/icons';
import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import type { ReactElement, ReactNode } from 'react';
import { useCompact } from '../../utils/use-media-query';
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
  /** Opens a submenu with these actions. */
  items?: MenuAction[];
};

export type MenuChoice = {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  choices: { value: string; label: string; description?: string }[];
};

export type MenuProps = {
  /** The element that opens the menu, usually a Button. */
  trigger: ReactElement<Record<string, unknown>>;
  /** Groups of actions, or a pick-one setting. A separator is drawn between groups; a group may carry a heading. */
  groups: (MenuAction[] | { label: string; items: MenuAction[] } | MenuChoice)[];
  align?: 'start' | 'center' | 'end';
};

function Content({ action }: { action: MenuAction }) {
  return (
    <span className="ds-menu-label">
      {action.icon}
      <span className="ds-option-text">
        {action.label}
        {action.description && <span className="ds-option-description">{action.description}</span>}
      </span>
    </span>
  );
}

function Action({ action }: { action: MenuAction }) {
  const compact = useCompact();
  const shared = { className: 'ds-menu-item', 'data-variant': action.variant ?? 'default', disabled: action.disabled };
  // A sheet has no room beside it for a flyout, so on phones the submenu's actions sit in place.
  if (action.items && compact) {
    return (
      <BaseMenu.Group>
        <BaseMenu.GroupLabel className="ds-menu-heading">{action.label}</BaseMenu.GroupLabel>
        {action.items.map((child) => <Action key={child.label} action={child} />)}
      </BaseMenu.Group>
    );
  }
  if (action.items) {
    return (
      <BaseMenu.SubmenuRoot>
        <BaseMenu.SubmenuTrigger {...shared}>
          <Content action={action} />
          <ChevronIcon className="ds-icon ds-menu-more" />
        </BaseMenu.SubmenuTrigger>
        <MenuPopup groups={[action.items]} align="start" sub />
      </BaseMenu.SubmenuRoot>
    );
  }
  const body = (
    <>
      <Content action={action} />
      {action.shortcut && <kbd className="ds-menu-shortcut" aria-hidden="true">{action.shortcut}</kbd>}
      {action.checked && <CheckIcon className="ds-icon" />}
    </>
  );
  return action.checked === undefined
    ? <BaseMenu.Item {...shared} onClick={action.onSelect}>{body}</BaseMenu.Item>
    : <BaseMenu.CheckboxItem {...shared} checked={action.checked} onClick={action.onSelect}>{body}</BaseMenu.CheckboxItem>;
}

/** The popup shared by both menus and their submenus. Base UI's context menu reuses the menu parts. */
export function MenuPopup({ groups, align, sub }: Required<Pick<MenuProps, 'groups'>> & { align?: MenuProps['align']; sub?: boolean }) {
  return (
    <BaseMenu.Portal>
      {!sub && <BaseMenu.Backdrop className="ds-menu-backdrop" />}
      <BaseMenu.Positioner className="ds-menu-positioner" sideOffset={sub ? 0 : 4} align={align}>
        <BaseMenu.Popup className="ds-menu-popup ds-text-body">
          {groups.map((group, index) => (
            <BaseMenu.Group key={index}>
              {index > 0 && <BaseMenu.Separator className="ds-menu-separator" />}
              {!Array.isArray(group) && <BaseMenu.GroupLabel className="ds-menu-heading">{group.label}</BaseMenu.GroupLabel>}
              {!Array.isArray(group) && 'choices' in group ? (
                <BaseMenu.RadioGroup value={group.value} onValueChange={(value) => group.onValueChange(String(value))}>
                  {group.choices.map((choice) => (
                    <BaseMenu.RadioItem key={choice.value} value={choice.value} className="ds-menu-item" data-variant="default" closeOnClick>
                      <Content action={choice} />
                      <BaseMenu.RadioItemIndicator><CheckIcon className="ds-icon" /></BaseMenu.RadioItemIndicator>
                    </BaseMenu.RadioItem>
                  ))}
                </BaseMenu.RadioGroup>
              ) : (Array.isArray(group) ? group : group.items).map((action) => <Action key={action.label} action={action} />)}
            </BaseMenu.Group>
          ))}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export function Menu({ trigger, groups, align = 'start' }: MenuProps) {
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger} />
      <MenuPopup groups={groups} align={align} />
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
      <MenuPopup groups={groups} />
    </BaseContextMenu.Root>
  );
}
