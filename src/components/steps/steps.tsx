import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { CheckIcon, CloseIcon } from '../../utils/icons';
import { Spinner } from '../spinner';
import './steps.css';

export type StepItem = {
  title: ReactNode;
  description?: ReactNode;
  /** Replaces the number. */
  icon?: ReactNode;
  /** `error` needs attention; `loading` is being worked on. Both override the progress state. */
  status?: 'error' | 'loading';
  /** Says the step can be skipped. */
  optional?: boolean;
  /** Shown under the step while it is current, or always when there is no progress. Vertical only. */
  content?: ReactNode;
};

export type StepsProps = Omit<ComponentPropsWithoutRef<'ol'>, 'children'> & {
  items: StepItem[];
  /** Index of the step in progress, from 0. Leave out for instructions with no progress. */
  current?: number;
  /** `timeline` joins markers with a line, `cards` gives each step a surface, `divided` rules between rows, `bar` shows progress segments. */
  variant?: 'timeline' | 'cards' | 'divided' | 'bar';
  /** `horizontal` suits three to five short steps in a wide space. */
  orientation?: 'vertical' | 'horizontal';
  /** Makes completed steps buttons, so the person can go back and change them. */
  onStepSelect?: (index: number) => void;
};

export function Steps({ items, current, variant = 'timeline', orientation = 'vertical', onStepSelect, className, ...props }: StepsProps) {
  const direction = variant === 'bar' ? 'horizontal' : orientation;
  return (
    <ol {...props} className={cx('ds-steps ds-text-body', className)} data-variant={variant} data-orientation={direction}>
      {items.map((item, i) => {
        const state = current === undefined ? undefined : i < current ? 'complete' : i === current ? 'current' : 'upcoming';
        const mark = item.status === 'error' ? <CloseIcon /> : item.status === 'loading' ? <Spinner /> : state === 'complete' ? <CheckIcon /> : (item.icon ?? (variant === 'divided' ? String(i + 1).padStart(2, '0') : i + 1));
        const head = (
          <>
            {variant !== 'bar' && <span className="ds-step-marker" aria-hidden="true">{mark}</span>}
            <span className="ds-step-text">
              <span className="ds-step-title ds-text-label">
                {item.title}
                {item.optional && <span className="ds-step-optional">Optional</span>}
                {state === 'complete' && <span className="ds-step-hidden">, completed</span>}
                {item.status === 'error' && <span className="ds-step-hidden">, needs attention</span>}
              </span>
              {item.description && <span className="ds-step-description">{item.description}</span>}
            </span>
          </>
        );
        return (
          <li key={i} className="ds-step" data-state={state} data-status={item.status} aria-current={state === 'current' ? 'step' : undefined}>
            {onStepSelect && state === 'complete'
              ? <button type="button" className="ds-step-head ds-focusable" onClick={() => onStepSelect(i)}>{head}</button>
              : <div className="ds-step-head">{head}</div>}
            {item.content && direction === 'vertical' && (state === undefined || state === 'current') && <div className="ds-step-body">{item.content}</div>}
          </li>
        );
      })}
    </ol>
  );
}
