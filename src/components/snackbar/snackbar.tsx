import { CloseIcon } from '../../utils/icons';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { usePlatform, type Platform } from '../../utils/platform';
import './snackbar.css';

export type SnackbarProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  message: ReactNode;
  action?: { label: string; onSelect: () => void };
  /** Milliseconds before it closes. `0` keeps it until dismissed. */
  duration?: number;
  platform?: Platform;
};

/** A snackbar at the bottom on Android, a banner at the top on iOS. */
export function Snackbar({ open, onOpenChange, message, action, duration = 5000, platform }: SnackbarProps) {
  const os = usePlatform(platform);
  const [held, setHeld] = useState(false);
  const [mounted, setMounted] = useState(false);
  const close = useRef(onOpenChange);
  close.current = onOpenChange;
  // The live region must exist before its text does.
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open || held || !duration) return;
    const timer = setTimeout(() => close.current(false), duration);
    return () => clearTimeout(timer);
  }, [open, held, duration, message]);
  if (!mounted) return null;
  return createPortal(
    <div className="ds-snackbar-region" data-platform={os} role="status">
      {open && (
        <div
          className="ds-snackbar ds-text-body"
          data-platform={os}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
          onKeyDown={(e) => e.key === 'Escape' && onOpenChange(false)}
        >
          <span className="ds-snackbar-message">{message}</span>
          {action && (
            <button type="button" className="ds-snackbar-action ds-focusable" onClick={() => { action.onSelect(); onOpenChange(false); setHeld(false); }}>
              {action.label}
            </button>
          )}
          <button type="button" className="ds-snackbar-action ds-focusable" aria-label="Dismiss" onClick={() => { onOpenChange(false); setHeld(false); }}><CloseIcon /></button>
        </div>
      )}
    </div>,
    document.body,
  );
}
