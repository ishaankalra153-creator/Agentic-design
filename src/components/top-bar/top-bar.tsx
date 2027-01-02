import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { ArrowBackIcon, BackIcon } from '../../utils/icons';
import { usePlatform, type Platform } from '../../utils/platform';
import './top-bar.css';

export type TopBarProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Shows the title large on its own row. */
  largeTitle?: boolean;
  /** Shows a back button that calls this. */
  onBack?: () => void;
  /** Accessible name of the back button, and its visible text on iOS. */
  backLabel?: string;
  /** Replaces the back button, for example a menu button. */
  leading?: ReactNode;
  /** Trailing buttons. Two or three at most. */
  actions?: ReactNode;
  platform?: Platform;
  className?: string;
  /** Use 1 when the bar title is the page's only heading. */
  headingLevel?: 1 | 2;
};

export function TopBar({ title, subtitle, largeTitle = false, onBack, backLabel = 'Back', leading, actions, platform, className, headingLevel = 2 }: TopBarProps) {
  const os = usePlatform(platform);
  const Title = `h${headingLevel}` as 'h2';
  const heading = (
    <div className="ds-top-bar-heading">
      <Title className="ds-top-bar-title">{title}</Title>
      {subtitle && <p className="ds-top-bar-subtitle">{subtitle}</p>}
    </div>
  );
  return (
    <header className={cx('ds-top-bar ds-text-body', className)} data-platform={os} data-large={largeTitle || undefined}>
      <div className="ds-top-bar-row">
        <div className="ds-top-bar-leading">
          {leading ??
            (onBack && (
              <button type="button" className="ds-top-bar-back ds-focusable" aria-label={backLabel} onClick={onBack}>
                {os === 'ios' ? <><BackIcon /><span aria-hidden="true">{backLabel}</span></> : <ArrowBackIcon />}
              </button>
            ))}
        </div>
        {!largeTitle && heading}
        <div className="ds-top-bar-actions">{actions}</div>
      </div>
      {largeTitle && heading}
    </header>
  );
}
