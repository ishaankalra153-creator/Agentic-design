import { Toggle } from '@base-ui/react/toggle';
import { Toolbar as Base } from '@base-ui/react/toolbar';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './toolbar.css';

export type ToolbarItem = { label: string; icon?: ReactNode; pressed?: boolean; onPressedChange?: (pressed: boolean) => void; onClick?: () => void; disabled?: boolean };

export type ToolbarProps = {
  /** Names the toolbar. */
  label: string;
  /** Groups of controls, separated by a hairline. An item with `pressed` is a toggle. */
  groups: ToolbarItem[][];
  className?: string;
};

export function Toolbar({ label, groups, className }: ToolbarProps) {
  return (
    <Base.Root aria-label={label} className={cx('ds-toolbar', className)}>
      {groups.map((group, index) => (
        <div key={index} className="ds-toolbar-group">
          {index > 0 && <Base.Separator className="ds-toolbar-separator" />}
          {group.map((item) => {
            const props = { className: 'ds-toolbar-button ds-focusable ds-text-label-sm', disabled: item.disabled, 'aria-label': item.icon ? item.label : undefined, title: item.icon ? item.label : undefined };
            return (
              <Base.Button key={item.label} {...props} onClick={item.onClick} render={item.pressed === undefined ? undefined : <Toggle pressed={item.pressed} onPressedChange={item.onPressedChange} />}>
                {item.icon ?? item.label}
              </Base.Button>
            );
          })}
        </div>
      ))}
    </Base.Root>
  );
}
