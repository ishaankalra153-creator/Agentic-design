import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import type { ReactElement, ReactNode } from 'react';
import './tooltip.css';

export type TooltipProps = {
  /** Short text. It must not hold links or buttons. */
  content: ReactNode;
  /** Key names shown as caps, for example ['⌘', 'K']. Visual only: bind the keys yourself. */
  shortcut?: string[];
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** The control being described. It needs its own accessible name. */
  children: ReactElement<Record<string, unknown>>;
};

/** Optional. Wrap a toolbar or the app so that after one tooltip, its neighbours open at once. */
export const TooltipProvider = BaseTooltip.Provider;

export function Tooltip({ content, shortcut, side = 'top', children }: TooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} delay={300} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner className="ds-tooltip-positioner" side={side} sideOffset={8}>
          <BaseTooltip.Popup className="ds-tooltip">
            {content}
            {shortcut && (
              <span className="ds-tooltip-keys">
                {shortcut.map((key) => <kbd key={key} className="ds-tooltip-kbd">{key}</kbd>)}
              </span>
            )}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
