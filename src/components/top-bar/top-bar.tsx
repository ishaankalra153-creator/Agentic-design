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
  /** Replaces the back button, for example a menu button or an avatar. */
  leading?: ReactNode;
  /** Trailing buttons. Two or three at most. */
  actions?: ReactNode;
  /** A row under the title that belongs to the bar: search, a segmented control, tabs or progress. */
  accessory?: ReactNode;
  /** `overlay` floats the buttons over a picture and drops the title from view. */
  variant?: 'solid' | 'overlay';
  /** Set once content has scrolled under the bar, to lift it with a shadow. */
  scrolled?: boolean;
  platform?: Platform;
  className?: string;
  /** Use 1 when the bar title is the page's only heading. */
  headingLevel?: 1 | 2;
};

export function TopBar({ title, subtitle, largeTitle = false, onBack, backLabel = 'Back', leading, actions, accessory, variant = 'solid', scrolled, platform, className, headingLevel = 2 }: TopBarProps) {
  const os = usePlatform(platform);
  const Title = `h${headingLevel}` as 'h2';
  const large = largeTitle && variant === 'solid';
  const heading = (
    <div className="ds-top-bar-heading">
      <Title className="ds-top-bar-title">{title}</Title>
      {subtitle && <p className="ds-top-bar-subtitle">{subtitle}</p>}
    </div>
  );
  return (
    <header className={cx('ds-top-bar ds-text-body', className)} data-platform={os} data-large={large || undefined} data-variant={variant} data-scrolled={scrolled || undefined}>
      <div className="ds-top-bar-row">
        <div className="ds-top-bar-leading">
          {leading ??
            (onBack && (
              <button type="button" className="ds-top-bar-back ds-focusable" aria-label={backLabel} onClick={onBack}>
                {os === 'ios' ? <><BackIcon />{variant === 'solid' && <span aria-hidden="true">{backLabel}</span>}</> : <ArrowBackIcon />}
              </button>
            ))}
        </div>
        {!large && heading}
        <div className="ds-top-bar-actions">{actions}</div>
      </div>
      {large && heading}
      {accessory && <div className="ds-top-bar-accessory">{accessory}</div>}
    </header>
  );
}
