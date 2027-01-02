import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { CheckIcon } from '../../utils/icons';
import './steps.css';

export type StepItem = {
  title: ReactNode;
  description?: ReactNode;
  /** Replaces the number. */
  icon?: ReactNode;
};

export type StepsProps = Omit<ComponentPropsWithoutRef<'ol'>, 'children'> & {
  items: StepItem[];
  /** Index of the step in progress, from 0. Leave out for instructions with no progress. */
  current?: number;
  /** `timeline` joins markers with a line; `cards` gives each step its own surface. */
  variant?: 'timeline' | 'cards';
  /** `horizontal` suits three to five short steps in a wide space. */
  orientation?: 'vertical' | 'horizontal';
};

export function Steps({ items, current, variant = 'timeline', orientation = 'vertical', className, ...props }: StepsProps) {
  return (
    <ol {...props} className={cx('ds-steps ds-text-body', className)} data-variant={variant} data-orientation={orientation}>
      {items.map((item, i) => {
        const state = current === undefined ? undefined : i < current ? 'complete' : i === current ? 'current' : 'upcoming';
        return (
          <li key={i} className="ds-step" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="ds-step-marker" aria-hidden="true">{state === 'complete' ? <CheckIcon /> : (item.icon ?? i + 1)}</span>
            <span className="ds-step-content">
              <span className="ds-step-title ds-text-label">{item.title}{state === 'complete' && <span className="ds-step-hidden">, completed</span>}</span>
              {item.description && <span className="ds-step-description">{item.description}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
