import { Drawer as Base } from '@base-ui/react/drawer';
import { useState, type ReactElement, type ReactNode } from 'react';
import { usePlatform, type Platform } from '../../utils/platform';
import './bottom-sheet.css';

export type SheetDetent = 'medium' | 'large';

export type BottomSheetProps = {
  trigger?: ReactElement<Record<string, unknown>>;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Heights the sheet rests at. With none, it fits its content. */
  detents?: SheetDetent[];
  /** A confirming button in the header, such as Done. */
  action?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  platform?: Platform;
};

export const BottomSheetClose = Base.Close;

const points = { medium: 0.5, large: 0.92 } as const;

export function BottomSheet({ trigger, title, description, children, detents, action, open, onOpenChange, platform }: BottomSheetProps) {
  const os = usePlatform(platform);
  const snapPoints = detents?.map((d) => points[d]);
  const [snap, setSnap] = useState<number | string | null>(snapPoints?.[0] ?? null);
  return (
    <Base.Root
      open={open}
      onOpenChange={(next) => {
        if (next) setSnap(snapPoints?.[0] ?? null);
        onOpenChange?.(next);
      }}
      swipeDirection="down"
      snapPoints={snapPoints}
      snapPoint={snapPoints ? snap : undefined}
      onSnapPointChange={snapPoints ? setSnap : undefined}
    >
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal>
        <Base.Backdrop className="ds-sheet-backdrop" />
        <Base.Viewport className="ds-sheet-viewport">
          <Base.Popup className="ds-sheet ds-text-body" data-platform={os} data-detents={snapPoints ? '' : undefined}>
            {snapPoints && snapPoints.length > 1 ? (
              <button
                type="button"
                className="ds-sheet-grab ds-focusable"
                aria-label="Resize sheet"
                onClick={() => setSnap((s) => snapPoints[(snapPoints.indexOf(s as 0.5) + 1) % snapPoints.length]!)}
              />
            ) : (
              <span className="ds-sheet-grab" aria-hidden="true" />
            )}
            <div className="ds-sheet-header">
              <Base.Close className="ds-sheet-close ds-focusable">{os === 'ios' ? 'Cancel' : 'Close'}</Base.Close>
              <Base.Title className="ds-sheet-title">{title}</Base.Title>
              <div className="ds-sheet-action">{action}</div>
            </div>
            <Base.Content className="ds-sheet-body">
              {description && <Base.Description className="ds-sheet-description">{description}</Base.Description>}
              {children}
            </Base.Content>
          </Base.Popup>
        </Base.Viewport>
      </Base.Portal>
    </Base.Root>
  );
}
